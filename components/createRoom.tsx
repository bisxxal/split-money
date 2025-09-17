
'use client'
import { createRoom } from '@/action/room.action'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const CreateRoom = ( ) => {

    const [users, setUsers] = useState(['']) // start with one empty user field
    const [room, setRoom] = useState(  '' )

    const router = useRouter()

    const handleAddUser = (e) => {
        e.preventDefault()
        setUsers([...users, '']) // Add a new empty user field
    }

    const handleUserChange = (index, value) => {
        const updatedUsers = [...users]
        updatedUsers[index] = value
        setUsers(updatedUsers)
    }

    const handleSubmit = () => {
         createRoomMutation.mutate({ room, users })
    }

    const createRoomMutation = useMutation({

        mutationFn: async ({ room, users }) => {
           return await  createRoom({ room, users })
        },
        onSuccess: (data) => {
            console.log('Room created successfully:', data)
            if(data.status === 200){
                console.log(data.room);
                if(data?.room?.id){
                    router.push('/room/' + data?.room?.id)
                }
            }
        },
        onError: (error) => {
            console.error('Error creating room:', error)
        },
    })

    return (
        <div>
            <form className='center  mx-auto   card w-fit p-4 flex-col  rounded-4xl gap-4' action={handleSubmit}>
                <input type="text" className='border-2 w-[400px] border-black' name='room' value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    placeholder='Room Name'
                />

                {users.map((user, index) => (
                    <input key={index} type="text"
                        className='border-2 w-[400px] border-black' name='user' value={user}  required={users.length >1}  onChange={(e) => handleUserChange(index, e.target.value)} placeholder={`User ID #${index + 1}`}
                    />
                ))}

                <button onClick={handleAddUser} className='base px-3 rounded-2xl py-2'>
                    + Add User
                </button>

                <button type="submit" className='p-4 buttonbg'>
                    Create Room
                </button>
            </form>
        </div>
    )
}

export default CreateRoom
