'use client'

import { useState, useTransition } from 'react'
import { deleteRoom } from './actions'
import RoomForm from './RoomForm'
import { Plus, Pencil, Trash2, DoorOpen, Loader2, AlertCircle, Users } from '@/app/components/Icons'
import ConfirmDialog from '@/app/components/ConfirmDialog'

type Room = {
  id: string
  name: string
  capacity: number
  facilities: string[]
}

export default function RoomList({
  rooms,
  facultyId,
}: {
  rooms: Room[]
  facultyId: string
}) {
  const [showForm, setShowForm] = useState(false)
  const [editingRoom, setEditingRoom] = useState<Room | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handleDelete(roomId: string) {
    setDeletingId(roomId)
    setConfirmDeleteId(null)
    setError(null)

    startTransition(async () => {
      const result = await deleteRoom(roomId)
      setDeletingId(null)
      if (!result.success) {
        setError(result.message ?? 'Gagal menghapus ruangan.')
      }
    })
  }

  return (
    <>
      {/* Header with Add button */}
      <div className="flex items-center justify-between mb-6 animate-fade-in-up fill-mode-both">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Ruangan</h1>
          <p className="text-slate-500 text-sm mt-1">
            Kelola daftar ruangan yang tersedia untuk peminjaman.
          </p>
        </div>
        <button
          onClick={() => { setEditingRoom(null); setShowForm(true) }}
          className="btn btn-accent"
        >
          <Plus className="h-4 w-4" />
          Tambah Ruangan
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl border bg-rose-50 border-rose-100 text-rose-700 text-sm flex items-center gap-2 animate-fade-in-down">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Room Cards Grid */}
      {rooms.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in-up fill-mode-both delay-100">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="card p-5 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <DoorOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{room.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                      <Users className="h-3 w-3" />
                      {room.capacity} orang
                    </div>
                  </div>
                </div>
              </div>

              {room.facilities && room.facilities.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {room.facilities.map((f, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-600 rounded-md border border-slate-200/50"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => { setEditingRoom(room); setShowForm(true) }}
                  className="flex-1 btn btn-sm bg-blue-50 text-blue-700 border border-blue-200/50 hover:bg-blue-100"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                <button
                  onClick={() => setConfirmDeleteId(room.id)}
                  disabled={isPending && deletingId === room.id}
                  className="flex-1 btn btn-sm bg-rose-50 text-rose-700 border border-rose-200/50 hover:bg-rose-100 disabled:opacity-50"
                >
                  {isPending && deletingId === room.id ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Trash2 className="h-3 w-3" />
                  )}
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl animate-fade-in">
          <DoorOpen className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm text-slate-500 font-medium mb-4">Belum ada ruangan terdaftar.</p>
          <button
            onClick={() => { setEditingRoom(null); setShowForm(true) }}
            className="btn btn-accent"
          >
            <Plus className="h-4 w-4" />
            Tambah Ruangan Pertama
          </button>
        </div>
      )}

      {/* Modal Form */}
      {showForm && (
        <RoomForm
          room={editingRoom}
          facultyId={facultyId}
          onClose={() => { setShowForm(false); setEditingRoom(null) }}
        />
      )}

      {/* Confirm Delete Dialog */}
      {confirmDeleteId && (
        <ConfirmDialog
          title="Hapus Ruangan?"
          message="Yakin ingin menghapus ruangan ini? Semua reservasi terkait akan terdampak. Aksi ini tidak dapat dibatalkan."
          confirmLabel="Ya, Hapus"
          variant="danger"
          onConfirm={() => handleDelete(confirmDeleteId)}
          onCancel={() => setConfirmDeleteId(null)}
          loading={isPending}
        />
      )}
    </>
  )
}
