"use client";
export const dynamic = 'force-dynamic';
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

export default function ReportsPage() {
  const { lang } = useLang()
  const [reports, setReports] = useState<any[]>([]);
  const [perms, setPerms] = useState<any>({});
  const [role, setRole] = useState("Company Admin");
  const [editing, setEditing] = useState<number>(-1);
  const [renaming, setRenaming] = useState<number>(-1);
  const [newName, setNewName] = useState("");
  // Edit Form State
  const [editName, setEditName] = useState("");
  const [editPK, setEditPK] = useState("");
  const [editFeedback, setEditFeedback] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("biray_reports");
    if (saved) setReports(JSON.parse(saved));
    const p = localStorage.getItem("biray_permissions");
    if (p) setPerms(JSON.parse(p));
    const u = localStorage.getItem("biray_user");
    if (u) setRole(JSON.parse(u).role);
  }, []);

  const saveAll = (next: any[]) => {
    setReports(next);
    localStorage.setItem("biray_reports", JSON.stringify(next));
  };

  const handleDelete = (index: number) => {
    const name = reports[index].name;
    if (!confirm(lang === 'EN' ? `Do you really want to Delete report "${name}"?` : `"${name}" রিপোর্টটা কি সত্যিই Delete করবা?`)) return;
    const next = reports.filter((_, i) => i !== index);
    saveAll(next);
    const newPerms = { ...perms };
    delete newPerms[name];
    setPerms(newPerms);
    localStorage.setItem("biray_permissions", JSON.stringify(newPerms));
    alert(lang === 'EN' ? "Report Deleted!" : "Report Delete হয়ে গেছে!");
  };

  const startRename = (index: number) => {
    setRenaming(index);
    setNewName(reports[index].name);
    setEditing(-1);
  };

  const saveRename = (index: number) => {
    if (!newName.trim()) return alert(lang === 'EN' ? "Enter new name" : "নতুন নাম দাও");
    const oldName = reports[index].name;
    const next = [...reports];
    next[index] = { ...next[index], name: newName.trim() };
    saveAll(next);
    if (perms[oldName]) {
      const newPerms = { ...perms };
      newPerms[newName.trim()] = newPerms[oldName];
      delete newPerms[oldName];
      setPerms(newPerms);
      localStorage.setItem("biray_permissions", JSON.stringify(newPerms));
    }
    setRenaming(-1);
    alert(lang === 'EN' ? "Renamed!" : "Rename হয়ে গেছে!");
  };

  // EDIT - পুরা ডিজাইন বদলানো
  const startEdit = (index: number) => {
    const r = reports[index];
    setEditing(index);
    setRenaming(-1);
    setEditName(r.name);
    setEditPK(r.primaryKey || "");
    setEditFeedback(r.feedbackCols || [""]);
  };

  const saveEdit = (index: number) => {
    if (!editName.trim()) return alert(lang === 'EN' ? "Enter Report Name" : "Report Name দাও");
    if (!editPK) return alert(lang === 'EN' ? "Select Primary Key" : "Primary Key সিলেক্ট করো");
    const oldName = reports[index].name;
    const next = [...reports];
    next[index] = {
      ...next[index],
      name: editName.trim(),
      primaryKey: editPK,
      feedbackCols: