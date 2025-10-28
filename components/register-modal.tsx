"use client"

import type React from "react"

import { useState } from "react"

interface RegisterModalProps {
  isOpen: boolean
  onClose: () => void
  language: string
}

export default function RegisterModal({ isOpen, onClose, language }: RegisterModalProps) {
  const [message, setMessage] = useState("")
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Save to localStorage
    const users = JSON.parse(localStorage.getItem("ramma_users") || "[]")
    users.push({ ...formData, created: Date.now() })
    localStorage.setItem("ramma_users", JSON.stringify(users))

    // Show success message
    const successMsg =
      language === "ar" ? "تم التسجيل بنجاح." : language === "fr" ? "Inscription réussie." : "Registered successfully."
    setMessage(successMsg)

    setTimeout(() => {
      setFormData({ name: "", email: "", password: "" })
      setMessage("")
      onClose()
    }, 1200)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div id="registerModal" className="modal" aria-hidden={!isOpen}>
      <div className="modal-panel">
        <button id="closeRegister" className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <h3 id="regTitle">
          {language === "ar"
            ? "تسجيل مستخدم جديد"
            : language === "fr"
              ? "Enregistrement d'un nouvel utilisateur"
              : "New user registration"}
        </h3>
        <form id="registerForm" onSubmit={handleSubmit}>
          <label>
            <span data-i18n="register.name">الاسم</span>
            <input name="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            <span data-i18n="register.email">البريد الإلكتروني</span>
            <input name="email" type="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            <span data-i18n="register.password">كلمة المرور</span>
            <input name="password" type="password" value={formData.password} onChange={handleChange} required />
          </label>
          <div className="form-actions">
            <button type="submit" className="btn">
              تسجيل
            </button>
            <button type="button" className="btn outline" onClick={onClose}>
              إلغاء
            </button>
          </div>
        </form>
        {message && (
          <div id="registerMsg" className="note" aria-live="polite">
            {message}
          </div>
        )}
      </div>
    </div>
  )
}
