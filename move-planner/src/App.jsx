import { useState, useRef, useCallback, useEffect } from "react";
import { db } from "./firebase";
import {
  collection, doc, onSnapshot, setDoc, deleteDoc, updateDoc, getDocs, writeBatch,
} from "firebase/firestore";
import {
  ROOMS, OWNERS, FURNITURE_CATEGORIES, DEFAULT_MOVE_TASKS,
  FPW, FPH, PLAN_ROOMS, WALLS, DOORS, GRID_SIZE,
  genId, roomById,
} from "./constants";

/* ════════════════════════════════════════════════════════
   FIREBASE HOOKS — real-time sync for all data
   ════════════════════════════════════════════════════════ */

function useFirestoreCollection(collectionName) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, collectionName), (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setData(items);
      setLoading(false);
    }, (err) => {
      console.error(`Firestore error (${collectionName}):`, err);
      setLoading(false);
    });
    return unsub;
  }, [collectionName]);

  const addItem = async (item) => {
    const id = item.id || genId();
    await setDoc(doc(db, collectionName, id), { ...item, id });
  };

  const updateItem = async (id, updates) => {
    await updateDoc(doc(db, collectionName, id), updates);
  };

  const removeItem = async (id) => {
    await deleteDoc(doc(db, collectionName, id));
  };

  return { data, loading, addItem, updateItem, removeItem };
}

/* ════════════════════════════════════════════════════════
   MAIN APP
   ════════════════════════════════════════════════════════ */

export default function App() {
  const [tab, setTab] = useState("packing");
  const [connected, setConnected] = useState(true);

  // Firebase collections
  const packing = useFirestoreCollection("packingItems");
  const furnColl = useFirestoreCollection("furniture");
  const moveColl = useFirestoreCollection("moveTasks");

  const items = packing.data;
  const furniture = furnColl.data;
  const moveTasks = moveColl.data;

  // Seed move tasks on first ever load
  const [seeded, setSeeded] = useState(false);
  useEffect(() => {
    if (seeded || moveColl.loading) return;
    if (moveTasks.length === 0) {
      (async () => {
        const batch = writeBatch(db);
        DEFAULT_MOVE_TASKS.forEach((phase) => {
          phase.tasks.forEach((t) => {
            const id = genId();
            batch.set(doc(db, "moveTasks", id), {
              id, name: t.name, owner: t.owner, phase: phase.phase, done: false,
            });
          });
        });
        await batch.commit();
      })();
    }
    setSeeded(true);
  }, [moveColl.loading, moveTasks.length, seeded]);

  /* ── Packing State ── */
  const [expandedRooms, setExpandedRooms] = useState(
    Object.fromEntries(ROOMS.map((r) => [r.id, true]))
  );
  const [showAddForm, setShowAddForm] = useState(null);
  const [newItem, setNewItem] = useState({ name: "", fromRoom: "", owner: "Both" });
  const [filterOwner, setFilterOwner] = useState("All");

  /* ── Layout State ── */
  const [selectedFurn, setSelectedFurn] = useState(null);
  const [expandedCat, setExpandedCat] = useState(null);
  const [snapOn, setSnapOn] = useState(true);
  const [viewMode, setViewMode] = useState("plan");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customItem, setCustomItem] = useState({ name: "", w: 40, h: 30, color: "#6B7280" });
  const dragRef = useRef(null);
  const planRef = useRef(null);
  const resizeRef = useRef(null);
  const furnitureRef = useRef(furniture);
  useEffect(() => { furnitureRef.current = furniture; }, [furniture]);

  /* ── Move Day State ── */
  const [expandedPhases, setExpandedPhases] = useState({ before: true, week: true, day: true, after: true });
  const [moveFilterOwner, setMoveFilterOwner] = useState("All");
  const [showAddMoveTask, setShowAddMoveTask] = useState(null);
  const [newMoveTask, setNewMoveTask] = useState({ name: "", owner: "Both" });

  const snap = (v) => (snapOn ? Math.round(v / GRID_SIZE) * GRID_SIZE : v);

  /* ── Packing Handlers ── */
  const addPackingItem = (toRoom) => {
    if (!newItem.name.trim()) return;
    packing.addItem({ id: genId(), name: newItem.name.trim(), toRoom, fromRoom: newItem.fromRoom, owner: newItem.owner, packed: false });
    setNewItem({ name: "", fromRoom: "", owner: "Both" });
    setShowAddForm(null);
  };
  const togglePacked = (item) => packing.updateItem(item.id, { packed: !item.packed });
  const roomItems = (roomId) => {
    let ri = items.filter((i) => i.toRoom === roomId);
    if (filterOwner !== "All") ri = ri.filter((i) => i.owner === filterOwner);
    return ri;
  };

  /* ── Move Day Handlers ── */
  const toggleMoveTask = (task) => moveColl.updateItem(task.id, { done: !task.done });
  const addMoveTask = (phase) => {
    if (!newMoveTask.name.trim()) return;
    moveColl.addItem({ id: genId(), name: newMoveTask.name.trim(), owner: newMoveTask.owner, phase, done: false });
    setNewMoveTask({ name: "", owner: "Both" });
    setShowAddMoveTask(null);
  };
  const phaseTasks = (phase) => {
    let t = moveTasks.filter((t) => t.phase === phase);
    if (moveFilterOwner !== "All") t = t.filter((t) => t.owner === moveFilterOwner);
    return t;
  };

  /* ── Layout Drag/Drop ── */
  const addFromPalette = (catItem, e) => {
    e.preventDefault();
    const rect = planRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = e.clientX || e.touches?.[0]?.clientX || 0;
    const cy = e.clientY || e.touches?.[0]?.clientY || 0;
    const id = genId();
    const nf = {
      id, typeId: catItem.id, name: catItem.name,
      x: snap(cx - rect.left - catItem.w / 2), y: snap(cy - rect.top - catItem.h / 2),
      w: catItem.w, h: catItem.h, color: catItem.color,
      opacity: catItem.opacity || 1, radius: catItem.radius || "4px",
    };
    furnColl.addItem(nf);
    setSelectedFurn(id);
    dragRef.current = { id, offsetX: catItem.w / 2, offsetY: catItem.h / 2, localX: nf.x, localY: nf.y };
  };

  const startDrag = (fId, e) => {
    e.stopPropagation();
    const f = furnitureRef.current.find((x) => x.id === fId);
    const rect = planRef.current?.getBoundingClientRect();
    if (!f || !rect) return;
    const cx = (e.clientX || e.touches?.[0]?.clientX || 0) - rect.left;
    const cy = (e.clientY || e.touches?.[0]?.clientY || 0) - rect.top;
    setSelectedFurn(fId);
    dragRef.current = { id: fId, offsetX: cx - f.x, offsetY: cy - f.y, localX: f.x, localY: f.y };
  };

  const startResize = (fId, e) => {
    e.stopPropagation(); e.preventDefault();
    const f = furnitureRef.current.find((x) => x.id === fId);
    if (!f) return;
    resizeRef.current = { id: fId, startX: e.clientX, startY: e.clientY, origW: f.w, origH: f.h, localW: f.w, localH: f.h };
  };

  // We use local refs for smooth dragging, then commit to Firebase on mouseup
  const [localOverrides, setLocalOverrides] = useState({});

  const onMouseMove = useCallback((e) => {
    const rect = planRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = (e.clientX || e.touches?.[0]?.clientX || 0) - rect.left;
    const cy = (e.clientY || e.touches?.[0]?.clientY || 0) - rect.top;
    if (dragRef.current) {
      const { id, offsetX, offsetY } = dragRef.current;
      const nx = snap(Math.max(0, Math.min(FPW - 20, cx - offsetX)));
      const ny = snap(Math.max(0, Math.min(FPH - 20, cy - offsetY)));
      dragRef.current.localX = nx;
      dragRef.current.localY = ny;
      setLocalOverrides((p) => ({ ...p, [id]: { ...p[id], x: nx, y: ny } }));
    }
    if (resizeRef.current) {
      const { id, startX, startY, origW, origH } = resizeRef.current;
      const nw = snap(Math.max(14, origW + e.clientX - startX));
      const nh = snap(Math.max(14, origH + e.clientY - startY));
      resizeRef.current.localW = nw;
      resizeRef.current.localH = nh;
      setLocalOverrides((p) => ({ ...p, [id]: { ...p[id], w: nw, h: nh } }));
    }
  }, [snapOn]);

  const onMouseUp = useCallback(() => {
    if (dragRef.current) {
      const { id, localX, localY } = dragRef.current;
      furnColl.updateItem(id, { x: localX, y: localY });
      dragRef.current = null;
    }
    if (resizeRef.current) {
      const { id, localW, localH } = resizeRef.current;
      furnColl.updateItem(id, { w: localW, h: localH });
      resizeRef.current = null;
    }
    setLocalOverrides({});
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onMouseMove);
    window.addEventListener("touchend", onMouseUp);
    return () => { window.removeEventListener("mousemove", onMouseMove); window.removeEventListener("mouseup", onMouseUp); window.removeEventListener("touchmove", onMouseMove); window.removeEventListener("touchend", onMouseUp); };
  }, [onMouseMove, onMouseUp]);

  const removeFurn = (id) => { furnColl.removeItem(id); if (selectedFurn === id) setSelectedFurn(null); };

  const addCustom = () => {
    if (!customItem.name.trim()) return;
    const id = genId();
    furnColl.addItem({ id, typeId: "custom_" + id, name: customItem.name.trim(), x: 340, y: 280, w: Number(customItem.w) || 40, h: Number(customItem.h) || 30, color: customItem.color, opacity: 1, radius: "4px" });
    setSelectedFurn(id);
    setCustomItem({ name: "", w: 40, h: 30, color: "#6B7280" });
    setShowCustomForm(false);
  };

  // Merge local drag overrides with Firebase data for smooth rendering
  const getFurn = (f) => ({ ...f, ...(localOverrides[f.id] || {}) });

  const rCount = (rid) => items.filter((i) => i.toRoom === rid).length;
  const rPacked = (rid) => items.filter((i) => i.toRoom === rid && i.packed).length;

  /* ── Style helpers ── */
  const pill = (active) => ({
    padding: "5px 14px", borderRadius: 20, cursor: "pointer", fontSize: 12, fontWeight: active ? 700 : 500,
    border: active ? "2px solid #F59E0B" : "1px solid #D1D5DB",
    background: active ? "#FFFBEB" : "#fff", color: "#1a1a1a",
  });
  const ownerBadge = (owner) => ({
    fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 10,
    background: owner === "Chris" ? "#DBEAFE" : owner === "Kacey" ? "#FCE7F3" : "#F3F4F6",
    color: owner === "Chris" ? "#2563EB" : owner === "Kacey" ? "#DB2777" : "#6B7280",
  });

  /* Loading state */
  if (packing.loading || furnColl.loading || moveColl.loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 48 }}>📦</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: "#6B7280" }}>Loading your Move Planner...</div>
        <div style={{ fontSize: 13, color: "#9CA3AF" }}>Connecting to Firebase</div>
      </div>
    );
  }

  /* ═══════════ PACKING TAB ═══════════ */
  const PackingTab = () => (
    <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12, overflowY: "auto", maxHeight: "calc(100vh - 105px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#6B7280" }}>Filter:</span>
        {["All", ...OWNERS].map((o) => <button key={o} onClick={() => setFilterOwner(o)} style={pill(filterOwner === o)}>{o}</button>)}
        <div style={{ marginLeft: "auto", fontSize: 12, color: "#9CA3AF", fontWeight: 600 }}>{items.filter((i) => i.packed).length} / {items.length} packed</div>
      </div>
      <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 3, transition: "width 0.3s", width: `${items.length ? (items.filter((i) => i.packed).length / items.length) * 100 : 0}%`, background: "linear-gradient(90deg, #F59E0B, #10B981)" }} />
      </div>
      {ROOMS.map((room) => {
        const ri = roomItems(room.id), packed = ri.filter((i) => i.packed).length, exp = expandedRooms[room.id];
        return (
          <div key={room.id} style={{ background: "#fff", borderRadius: 10, border: `1px solid ${room.color}25`, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div onClick={() => setExpandedRooms((p) => ({ ...p, [room.id]: !p[room.id] }))}
              style={{ display: "flex", alignItems: "center", padding: "10px 14px", cursor: "pointer", background: room.accent, borderLeft: `5px solid ${room.color}`, gap: 10 }}>
              <span style={{ fontSize: 15, fontWeight: 700, flex: 1, color: room.color }}>{room.name}</span>
              <span style={{ fontSize: 12, color: "#6B7280", fontWeight: 500 }}>{packed}/{ri.length}</span>
              <span style={{ fontSize: 11, transform: exp ? "rotate(180deg)" : "rotate(0)", transition: "0.2s" }}>▼</span>
            </div>
            {exp && (
              <div style={{ padding: "8px 12px" }}>
                {ri.length === 0 && <p style={{ fontSize: 13, color: "#9CA3AF", margin: "8px 0", fontStyle: "italic" }}>No items yet — add your first box or item below.</p>}
                {ri.map((item) => (
                  <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 4px", borderBottom: "1px solid #F3F4F6" }}>
                    <input type="checkbox" checked={!!item.packed} onChange={() => togglePacked(item)} style={{ width: 18, height: 18, cursor: "pointer", accentColor: room.color }} />
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 500, textDecoration: item.packed ? "line-through" : "none", color: item.packed ? "#9CA3AF" : "#1a1a1a" }}>{item.name}</span>
                    {item.fromRoom && <span style={{ fontSize: 11, color: "#9CA3AF", background: "#F3F4F6", padding: "2px 8px", borderRadius: 10 }}>from: {item.fromRoom}</span>}
                    <span style={ownerBadge(item.owner)}>{item.owner}</span>
                    <button onClick={() => packing.removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#D1D5DB", fontSize: 16, padding: "0 4px" }}>✕</button>
                  </div>
                ))}
                {showAddForm === room.id ? (
                  <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 8, flexWrap: "wrap" }}>
                    <input autoFocus placeholder="Box / item name..." value={newItem.name} onChange={(e) => setNewItem((p) => ({ ...p, name: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && addPackingItem(room.id)}
                      style={{ flex: "1 1 140px", padding: "7px 10px", borderRadius: 6, border: "1px solid #D1D5DB", fontSize: 13 }} />
                    <input placeholder="From room (optional)" value={newItem.fromRoom} onChange={(e) => setNewItem((p) => ({ ...p, fromRoom: e.target.value }))}
                      style={{ flex: "0 1 130px", padding: "7px 10px", borderRadius: 6, border: "1px solid #D1D5DB", fontSize: 13 }} />
                    <select value={newItem.owner} onChange={(e) => setNewItem((p) => ({ ...p, owner: e.target.value }))} style={{ padding: "7px 8px", borderRadius: 6, border: "1px solid #D1D5DB", fontSize: 13 }}>
                      {OWNERS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                    <button onClick={() => addPackingItem(room.id)} style={{ padding: "7px 14px", borderRadius: 6, background: room.color, color: "#fff", border: "none", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Add</button>
                    <button onClick={() => setShowAddForm(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", fontSize: 18 }}>✕</button>
                  </div>
                ) : (
                  <button onClick={() => { setShowAddForm(room.id); setNewItem({ name: "", fromRoom: "", owner: "Both" }); }}
                    style={{ marginTop: 8, padding: "6px 14px", borderRadius: 6, border: `1px dashed ${room.color}80`, background: "transparent", color: room.color, fontWeight: 600, fontSize: 12, cursor: "pointer", width: "100%" }}>
                    + Add box or item
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  /* ═══════════ LAYOUT TAB ═══════════ */
  const LayoutTab = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 105px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", background: "#fff", borderBottom: "1px solid #E5E7EB", flexWrap: "wrap" }}>
        <button onClick={() => setViewMode("plan")} style={pill(viewMode === "plan")}>🛋️ Furniture Planner</button>
        <button onClick={() => setViewMode("inventory")} style={pill(viewMode === "inventory")}>📦 Room Inventory</button>
        <div style={{ width: 1, height: 24, background: "#E5E7EB" }} />
        <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#6B7280", cursor: "pointer" }}>
          <input type="checkbox" checked={snapOn} onChange={() => setSnapOn(!snapOn)} style={{ accentColor: "#F59E0B" }} /> Snap to Grid
        </label>
        {selectedFurn && (() => { const sf = furniture.find((f) => f.id === selectedFurn); return sf ? (
          <><div style={{ width: 1, height: 24, background: "#E5E7EB" }} />
          <span style={{ fontSize: 12, color: "#6B7280" }}>Selected: <strong style={{ color: "#1a1a1a" }}>{sf.name}</strong></span>
          <span style={{ fontSize: 11, color: "#9CA3AF" }}>{sf.w}×{sf.h}</span>
          <button onClick={() => removeFurn(selectedFurn)} style={{ padding: "4px 12px", borderRadius: 6, border: "1px solid #FCA5A5", background: "#FEF2F2", color: "#DC2626", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Remove</button></>
        ) : null; })()}
      </div>
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ width: 230, minWidth: 230, background: "#fff", borderRight: "1px solid #E5E7EB", overflowY: "auto", padding: "8px 0" }}>
          {viewMode === "plan" ? (<>
            <div style={{ padding: "6px 14px", fontSize: 11, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 1 }}>Furniture Palette</div>
            <div style={{ padding: "4px 14px 8px", fontSize: 11, color: "#9CA3AF" }}>Click category → drag item to plan</div>
            {FURNITURE_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <div onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}
                  style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", cursor: "pointer", background: expandedCat === cat.id ? "#FFFBEB" : "transparent", borderLeft: expandedCat === cat.id ? "3px solid #F59E0B" : "3px solid transparent", fontSize: 13, fontWeight: 600 }}>
                  <span>{cat.icon}</span><span style={{ flex: 1 }}>{cat.name}</span>
                  <span style={{ fontSize: 10, color: "#9CA3AF", transform: expandedCat === cat.id ? "rotate(180deg)" : "", transition: "0.2s" }}>▼</span>
                </div>
                {expandedCat === cat.id && cat.items.map((item) => (
                  <div key={item.id} onMouseDown={(e) => addFromPalette(item, e)}
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 28px", cursor: "grab", fontSize: 12, color: "#374151", borderBottom: "1px solid #F9FAFB" }}>
                    <div style={{ width: 16, height: 12, borderRadius: item.radius === "50%" ? "50%" : 2, background: item.color, opacity: item.opacity || 1, flexShrink: 0, border: "1px solid rgba(0,0,0,0.1)" }} />
                    <span style={{ flex: 1 }}>{item.name}</span>
                    <span style={{ fontSize: 10, color: "#B0B0B0" }}>{item.w}×{item.h}</span>
                  </div>
                ))}
              </div>
            ))}
            <div style={{ padding: "12px 14px", borderTop: "1px solid #E5E7EB", marginTop: 8 }}>
              {!showCustomForm ? (
                <button onClick={() => setShowCustomForm(true)} style={{ width: "100%", padding: "8px", borderRadius: 8, border: "2px dashed #D1D5DB", background: "#FAFAFA", color: "#6B7280", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>✚ Add Custom Item</button>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" }}>Custom Item</span>
                  <input autoFocus placeholder="Item name..." value={customItem.name} onChange={(e) => setCustomItem((p) => ({ ...p, name: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && addCustom()}
                    style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid #D1D5DB", fontSize: 12 }} />
                  <div style={{ display: "flex", gap: 6 }}>
                    <div style={{ flex: 1 }}><label style={{ fontSize: 10, color: "#9CA3AF" }}>W</label><input type="number" value={customItem.w} onChange={(e) => setCustomItem((p) => ({ ...p, w: e.target.value }))} style={{ width: "100%", padding: "4px 6px", borderRadius: 4, border: "1px solid #D1D5DB", fontSize: 12 }} /></div>
                    <div style={{ flex: 1 }}><label style={{ fontSize: 10, color: "#9CA3AF" }}>H</label><input type="number" value={customItem.h} onChange={(e) => setCustomItem((p) => ({ ...p, h: e.target.value }))} style={{ width: "100%", padding: "4px 6px", borderRadius: 4, border: "1px solid #D1D5DB", fontSize: 12 }} /></div>
                    <div style={{ flex: 1 }}><label style={{ fontSize: 10, color: "#9CA3AF" }}>Color</label><input type="color" value={customItem.color} onChange={(e) => setCustomItem((p) => ({ ...p, color: e.target.value }))} style={{ width: "100%", height: 28, padding: 0, border: "1px solid #D1D5DB", borderRadius: 4, cursor: "pointer" }} /></div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={addCustom} style={{ flex: 1, padding: "6px", borderRadius: 6, background: "#F59E0B", color: "#fff", border: "none", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>Add to Plan</button>
                    <button onClick={() => setShowCustomForm(false)} style={{ padding: "6px 10px", borderRadius: 6, background: "#F3F4F6", border: "none", color: "#6B7280", fontSize: 12, cursor: "pointer" }}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </>) : (<>
            <div style={{ padding: "6px 14px", fontSize: 11, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 1 }}>Room Inventory</div>
            <div style={{ padding: "4px 14px 8px", fontSize: 11, color: "#9CA3AF" }}>Click a room to see assigned items</div>
            {ROOMS.map((room) => (
              <div key={room.id} onClick={() => setSelectedRoom(selectedRoom === room.id ? null : room.id)}
                style={{ padding: "8px 14px", cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", gap: 8, background: selectedRoom === room.id ? room.accent : "transparent", borderLeft: `3px solid ${selectedRoom === room.id ? room.color : "transparent"}` }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: room.color }} />
                <span style={{ flex: 1, fontWeight: 600 }}>{room.name}</span>
                <span style={{ color: "#9CA3AF", fontSize: 11 }}>{rPacked(room.id)}/{rCount(room.id)}</span>
              </div>
            ))}
            {selectedRoom && (
              <div style={{ padding: "8px 14px", borderTop: "1px solid #E5E7EB", marginTop: 4 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: roomById(selectedRoom)?.color, marginBottom: 6 }}>{roomById(selectedRoom)?.name}</div>
                {items.filter((i) => i.toRoom === selectedRoom).length === 0 && <div style={{ fontSize: 12, color: "#9CA3AF", fontStyle: "italic" }}>No items assigned</div>}
                {items.filter((i) => i.toRoom === selectedRoom).map((item) => (
                  <div key={item.id} style={{ fontSize: 12, padding: "3px 0", display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ color: item.packed ? "#10B981" : "#D1D5DB" }}>{item.packed ? "✓" : "○"}</span>
                    <span style={{ textDecoration: item.packed ? "line-through" : "none", color: item.packed ? "#9CA3AF" : "#374151" }}>{item.name}</span>
                  </div>
                ))}
              </div>
            )}
          </>)}
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: 20, background: "#F5F0EB", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
          <div ref={planRef} onClick={() => setSelectedFurn(null)} style={{ position: "relative", width: FPW, height: FPH, background: "#FEFDFB", flexShrink: 0, userSelect: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.12)" }}>
            {snapOn && (<svg style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.05 }} width={FPW} height={FPH}>
              {Array.from({ length: FPW / GRID_SIZE + 1 }).map((_, i) => <line key={`v${i}`} x1={i * GRID_SIZE} y1={0} x2={i * GRID_SIZE} y2={FPH} stroke="#000" strokeWidth={0.5} />)}
              {Array.from({ length: FPH / GRID_SIZE + 1 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * GRID_SIZE} x2={FPW} y2={i * GRID_SIZE} stroke="#000" strokeWidth={0.5} />)}
            </svg>)}
            {PLAN_ROOMS.map((pr) => {
              const room = ROOMS.find((r) => r.id === pr.id), color = room?.color || "#9CA3AF", accent = room?.accent || "#F3F4F6";
              const isHl = viewMode === "inventory" && selectedRoom === pr.id;
              return (
                <div key={pr.id} onClick={(e) => { if (viewMode === "inventory" && !pr.noInteract) { e.stopPropagation(); setSelectedRoom(selectedRoom === pr.id ? null : pr.id); } }}
                  style={{ position: "absolute", left: pr.x, top: pr.y, width: pr.w, height: pr.h, background: isHl ? `${color}20` : `${accent}55`, borderRadius: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: viewMode === "inventory" && !pr.noInteract ? "pointer" : "default", transition: "background 0.2s", zIndex: 1 }}>
                  <span style={{ fontSize: pr.w < 110 ? 10 : 12, fontWeight: 700, color, textAlign: "center", lineHeight: 1.2, pointerEvents: "none" }}>{pr.label || room?.name}</span>
                  {!pr.noInteract && <span style={{ fontSize: 10, color: "#9CA3AF", pointerEvents: "none", marginTop: 2 }}>{rCount(pr.id)} items</span>}
                </div>
              );
            })}
            <svg style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }} width={FPW} height={FPH}>
              {WALLS.map((w, i) => <line key={i} x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2} stroke="#1a1a1a" strokeWidth={3} strokeLinecap="round" />)}
            </svg>
            {DOORS.map((d, i) => <div key={`d${i}`} title={d.label} style={{ position: "absolute", left: d.x, top: d.y, width: d.w, height: d.h, background: "#F59E0B", borderRadius: 2, zIndex: 6, pointerEvents: "none", opacity: 0.65 }} />)}
            {furniture.map((rawF) => {
              const f = getFurn(rawF);
              return (
                <div key={f.id} onMouseDown={(e) => startDrag(f.id, e)} onClick={(e) => { e.stopPropagation(); setSelectedFurn(f.id); }}
                  style={{ position: "absolute", left: f.x, top: f.y, width: f.w, height: f.h, background: f.color, opacity: f.opacity || 0.85, borderRadius: f.radius || 4, border: selectedFurn === f.id ? "2px solid #F59E0B" : "1px solid rgba(0,0,0,0.2)", cursor: "move", zIndex: selectedFurn === f.id ? 100 : 10, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: selectedFurn === f.id ? "0 0 0 2px #F59E0B44, 0 2px 8px rgba(0,0,0,0.2)" : "0 1px 3px rgba(0,0,0,0.15)" }}>
                  <span style={{ fontSize: Math.min(10, Math.max(7, f.w / 7)), color: "#fff", fontWeight: 600, textAlign: "center", lineHeight: 1.1, pointerEvents: "none", textShadow: "0 1px 2px rgba(0,0,0,0.5)", padding: 2, overflow: "hidden" }}>{f.name}</span>
                  {selectedFurn === f.id && <div onMouseDown={(e) => startResize(f.id, e)} style={{ position: "absolute", right: -5, bottom: -5, width: 11, height: 11, background: "#F59E0B", border: "2px solid #fff", borderRadius: 2, cursor: "nwse-resize", zIndex: 101 }} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  /* ═══════════ MOVE DAY TAB ═══════════ */
  const MoveDayTab = () => {
    const ft = moveFilterOwner === "All" ? moveTasks : moveTasks.filter((t) => t.owner === moveFilterOwner);
    const totalT = ft.length, doneT = ft.filter((t) => t.done).length;
    return (
      <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12, overflowY: "auto", maxHeight: "calc(100vh - 105px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#6B7280" }}>Filter:</span>
          {["All", ...OWNERS].map((o) => <button key={o} onClick={() => setMoveFilterOwner(o)} style={pill(moveFilterOwner === o)}>{o}</button>)}
          <div style={{ marginLeft: "auto", fontSize: 12, color: "#9CA3AF", fontWeight: 600 }}>{doneT} / {totalT} done</div>
        </div>
        <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 3, transition: "width 0.3s", width: `${totalT ? (doneT / totalT) * 100 : 0}%`, background: "linear-gradient(90deg, #3B82F6, #10B981)" }} />
        </div>
        {DEFAULT_MOVE_TASKS.map((phaseInfo) => {
          const pt = phaseTasks(phaseInfo.phase), pDone = pt.filter((t) => t.done).length, exp = expandedPhases[phaseInfo.phase];
          return (
            <div key={phaseInfo.phase} style={{ background: "#fff", borderRadius: 10, border: `1px solid ${phaseInfo.phaseColor}25`, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div onClick={() => setExpandedPhases((p) => ({ ...p, [phaseInfo.phase]: !p[phaseInfo.phase] }))}
                style={{ display: "flex", alignItems: "center", padding: "10px 14px", cursor: "pointer", background: `${phaseInfo.phaseColor}10`, borderLeft: `5px solid ${phaseInfo.phaseColor}`, gap: 10 }}>
                <span style={{ fontSize: 18 }}>{phaseInfo.phaseIcon}</span>
                <span style={{ fontSize: 15, fontWeight: 700, flex: 1, color: phaseInfo.phaseColor }}>{phaseInfo.phaseLabel}</span>
                <span style={{ fontSize: 12, color: "#6B7280", fontWeight: 500 }}>{pDone}/{pt.length}</span>
                <span style={{ fontSize: 11, transform: exp ? "rotate(180deg)" : "rotate(0)", transition: "0.2s" }}>▼</span>
              </div>
              {exp && (
                <div style={{ padding: "8px 12px" }}>
                  {pt.length === 0 && <p style={{ fontSize: 13, color: "#9CA3AF", margin: "8px 0", fontStyle: "italic" }}>No tasks match current filter.</p>}
                  {pt.map((task) => (
                    <div key={task.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 4px", borderBottom: "1px solid #F3F4F6" }}>
                      <input type="checkbox" checked={!!task.done} onChange={() => toggleMoveTask(task)} style={{ width: 18, height: 18, cursor: "pointer", accentColor: phaseInfo.phaseColor }} />
                      <span style={{ flex: 1, fontSize: 13, fontWeight: 500, textDecoration: task.done ? "line-through" : "none", color: task.done ? "#9CA3AF" : "#1a1a1a" }}>{task.name}</span>
                      <span style={ownerBadge(task.owner)}>{task.owner}</span>
                      <button onClick={() => moveColl.removeItem(task.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#D1D5DB", fontSize: 16, padding: "0 4px" }}>✕</button>
                    </div>
                  ))}
                  {showAddMoveTask === phaseInfo.phase ? (
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 8, flexWrap: "wrap" }}>
                      <input autoFocus placeholder="New task..." value={newMoveTask.name} onChange={(e) => setNewMoveTask((p) => ({ ...p, name: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && addMoveTask(phaseInfo.phase)}
                        style={{ flex: "1 1 200px", padding: "7px 10px", borderRadius: 6, border: "1px solid #D1D5DB", fontSize: 13 }} />
                      <select value={newMoveTask.owner} onChange={(e) => setNewMoveTask((p) => ({ ...p, owner: e.target.value }))} style={{ padding: "7px 8px", borderRadius: 6, border: "1px solid #D1D5DB", fontSize: 13 }}>
                        {OWNERS.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                      <button onClick={() => addMoveTask(phaseInfo.phase)} style={{ padding: "7px 14px", borderRadius: 6, background: phaseInfo.phaseColor, color: "#fff", border: "none", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Add</button>
                      <button onClick={() => setShowAddMoveTask(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", fontSize: 18 }}>✕</button>
                    </div>
                  ) : (
                    <button onClick={() => { setShowAddMoveTask(phaseInfo.phase); setNewMoveTask({ name: "", owner: "Both" }); }}
                      style={{ marginTop: 8, padding: "6px 14px", borderRadius: 6, border: `1px dashed ${phaseInfo.phaseColor}80`, background: "transparent", color: phaseInfo.phaseColor, fontWeight: 600, fontSize: 12, cursor: "pointer", width: "100%" }}>
                      + Add task
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  /* ═══════════ MAIN RENDER ═══════════ */
  const TABS = [
    { id: "packing", icon: "📋", label: "Packing" },
    { id: "layout", icon: "🏠", label: "Layout" },
    { id: "moveday", icon: "🚚", label: "Move Day" },
  ];

  return (
    <>
      <div style={{ background: "#1a1a1a", color: "#fff", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "3px solid #F59E0B" }}>
        <div>
          <div style={{ fontSize: 21, fontWeight: 700, letterSpacing: "-0.5px" }}>📦 Chris & Kacey's Move Planner</div>
          <div style={{ fontSize: 12, color: "#9CA3AF" }}>Settler's Gate — C1 Unit · 3 Bed / 2 Bath · 1,231 sq ft</div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280", textAlign: "right" }}>
          <div>{items.length} items · {items.filter((i) => i.packed).length} packed</div>
          <div>{furniture.length} furniture · {moveTasks.filter((t) => t.done).length}/{moveTasks.length} tasks</div>
          <div style={{ marginTop: 2, display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end" }}>
            <div className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
            <span style={{ fontSize: 10, color: "#10B981" }}>Live Sync</span>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", background: "#fff", borderBottom: "1px solid #E5E7EB", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        {TABS.map((t) => (
          <div key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: "12px 28px", fontWeight: 600, fontSize: 14, cursor: "pointer", borderBottom: tab === t.id ? "3px solid #F59E0B" : "3px solid transparent", color: tab === t.id ? "#1a1a1a" : "#9CA3AF", background: tab === t.id ? "#FFFBF0" : "transparent", transition: "all 0.2s" }}>
            {t.icon} {t.label}
          </div>
        ))}
      </div>
      {tab === "packing" && <PackingTab />}
      {tab === "layout" && <LayoutTab />}
      {tab === "moveday" && <MoveDayTab />}
    </>
  );
}
