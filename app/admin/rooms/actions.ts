'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createRoom(data: {
  name: string
  capacity: number
  facilities: string[]
  faculty_id: string
}) {
  const supabase = await createClient()

  const { error } = await supabase.from('rooms').insert({
    name: data.name,
    capacity: data.capacity,
    facilities: data.facilities,
    faculty_id: data.faculty_id,
  })

  if (error) {
    return { success: false, message: error.message }
  }

  revalidatePath('/admin/rooms')
  return { success: true }
}

export async function updateRoom(
  roomId: string,
  data: { name: string; capacity: number; facilities: string[] }
) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('rooms')
    .update({
      name: data.name,
      capacity: data.capacity,
      facilities: data.facilities,
    })
    .eq('id', roomId)

  if (error) {
    return { success: false, message: error.message }
  }

  revalidatePath('/admin/rooms')
  return { success: true }
}

export async function deleteRoom(roomId: string) {
  const supabase = await createClient()

  const { error } = await supabase.from('rooms').delete().eq('id', roomId)

  if (error) {
    return { success: false, message: error.message }
  }

  revalidatePath('/admin/rooms')
  return { success: true }
}
