import { createPurches } from '@/action/split.action';
import { toastError } from '@/lib/toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { use } from 'react'

const CreatePurches = ({ roomId }: { roomId: string }) => {

    const client = useQueryClient();
    const handelSubmit = (formData: FormData) => {
        formData.append('roomId', roomId)

        const title = formData.get('title') as string;
        const amount = parseFloat(formData.get('amount') as string);

        if (!title || !amount || !roomId) {
            toastError("All fields are required");
            return;
        }

        createRoomMutation.mutate(formData)
    }
    const createRoomMutation = useMutation({

        mutationFn: async (formData: FormData) => {
            return await createPurches(formData)
        },
        onSuccess: (data) => {
            console.log('Room created successfully:', data)
            if (data.status === 200) {
                client.invalidateQueries({ queryKey: ['room' ] });
            }
        },
        onError: (error) => {
            console.error('Error creating room:', error)
        },
    })

    return (
        <div>
            <form className='card rounded-3xl mt-10 px-5 py-3 !w-[500px] flex gap-3 flex-col' action={handelSubmit}>
                <label htmlFor="">Title</label>
                <input type="text" className='border-2 w-full ' name='title' />
                <label htmlFor="">Amount</label>
                <input type="number" className='border-2 w-full ' name='amount' />

                <button type='submit' className=' buttonbg w-fit mt-5 '>Create Purches</button>
            </form>
        </div>
    )
}

export default CreatePurches