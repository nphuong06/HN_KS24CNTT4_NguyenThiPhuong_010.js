import React, { useState, useEffect } from "react";
type Contact = {
    id: number;
    name: string;
    phone: string;
};
export default function ContactApp() {
    const [contacts, setContacts] = useState<Contact[]>(() => {
        const saved = localStorage.getItem("contacts");
        return saved ? JSON.parse(saved) : [];
    });
    const [form, setForm] = useState({ name: "", phone: "" });
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);


    useEffect(() => {
        localStorage.setItem("contacts", JSON.stringify(contacts));
    }, [contacts]);
    const validate = () => {
        if (!form.name || !form.phone) {
            alert("Tên và số điện thoại không được để trống");
            return false;
        }
        if (
            contacts.some(
                (c) => c.phone === form.phone && c.id !== editingId
            )
        ) {
            alert("Số điện thoại đã tồn tại");
            return false;
        }
        return true;
    };
    const handleAddOrUpdate = () => {
        if (!validate()) return;
        if (editingId) {
            setContacts((prev) =>
                prev.map((c) =>
                    c.id === editingId ? { ...c, ...form } : c
                )
            );
            setEditingId(null);
        } else {
            setContacts((prev) => [
                ...prev,
                { id: Date.now(), ...form },
            ]);
        }
        setForm({ name: "", phone: "" });
    };
    const handleEdit = (contact: Contact) => {
        setForm({ name: contact.name, phone: contact.phone });
        setEditingId(contact.id);
    }
    const handleDelete = () => {
        if (deleteId) {
            setContacts((prev) => prev.filter((c) => c.id !== deleteId));
            setDeleteId(null);
        }
    };
    return (
        <div className="min-h-screen bg-gray-100 flex justify-center p-6">
            <div className="w-full max-w-3xl">
                <div className="bg-green-600 text-white p-4 rounded-t-lg shadow-md flex items-center gap-2">
                    <span className="text-2xl"></span>
                    <h1 className="text-xl font-bold">Quản Lý Liên Hệ</h1>
                </div>
                <div className="bg-white shadow-md p-4 flex gap-2 items-center">
                    <span className="text-green-600">Thêm liên hệ mới</span>
                    <input
                        type="text"
                        placeholder="Tên liên hệ"
                        className="border p-2 flex-1"
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                    />
                    <input
                        type="text"
                        placeholder="Số điện thoại"
                        className="border p-2 flex-1"
                        value={form.phone}
                        onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                        }
                    />
                    <button
                        onClick={handleAddOrUpdate}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        {editingId ? "Cập nhật" : "Thêm"}
                    </button>
                </div>
                <div className="bg-white shadow-md p-4 flex gap-2 items-center">
                    <span className="text-green-600">➕ Thêm liên hệ mới</span>
                    <input
                        type="text"
                        placeholder="Tên liên hệ"
                        className="border p-2 flex-1"
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                    />
                    <input
                        type="text"
                        placeholder="Số điện thoại"
                        className="border p-2 flex-1"
                        value={form.phone}
                        onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                        }
                    />
                    <button
                        onClick={handleAddOrUpdate}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        {editingId ? "Cập nhật" : "Thêm"}
                    </button>
                </div>
                <div className="flex justify-center mt-4 gap-2">
                    <button className="px-3 py-1 border rounded bg-gray-200">{"<"}</button>
                    <span className="px-3 py-1 border rounded bg-white">1</span>
                    <button className="px-3 py-1 border rounded bg-gray-200">{">"}</button>
                </div>

            </div>


        </div>
    )
}

