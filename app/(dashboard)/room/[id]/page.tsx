'use client'
import { getRoomDetails } from '@/action/room.action';
import CreatePurches from '@/components/createPurches';
import CreateRoom from '@/components/createRoom';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import React, { useState } from 'react'

const RoomIdPage = () => {
    const [show, setShow] = useState(false)
    const parmas = useParams();
    const id  = parmas.id as string;

    const { data, isLoading } = useQuery({
        queryKey: ['room', id],
        queryFn: async () => {
            return await getRoomDetails(id);
        }
    });

    console.log(data?.room)

    return (
        <div className=' w-full h-full px-20 pb-20 max-md:px-4'>
            <button className='mx-auto buttonbg  m-4 ' onClick={() => setShow(!show)}>{show ? 'Close' : 'Add Members'}</button>
            {/* { show &&    <CreateRoom  />} */}

            {isLoading ? (
                <p>Loading room details...</p>
            ) : data && data.status === 200 ? (
                <div className=' card  p-5  rounded-3xl '>
                    <h1 className='text-3xl textbase text-center font-bold mb-4'>  {data.room.name}</h1>
                    <div className=' center flex-warp gap-3 '>
                        {data && data?.room?.members.map((member) => (
                            <div className=' card  rounded-3xl px-5 py-2' key={member.id}> 
                              { data?.room?.createdById === member.user.id &&  <p className=' text-end textbase'>Admin</p>}
                                <div className=' flex gap-3 items-center '>
                                    <img src={member.user.image!} className=' w-12 h-12 rounded-full' alt="" />
                                    <h1>{member.user.name}</h1>
                                </div>
                            </div>

                        ))}
                    </div>
                </div>
            ) : (
                <p>Error loading room details.</p>
            )}

            {
                data && data.status === 200 && data?.room?.purchases?.length > 0 && (
                    <div className=' mt-10 '>
                        <h1 className=' text-2xl font-bold mb-5 '>Purches</h1>
                        <div className=' flex flex-col gap-3 '>
                            {data && data?.room?.purchases.map((purchase: any) => (
                                <div key={purchase.id} className=' card p-5 rounded-3xl '>
                                    <div className=' flex justify-between items-center '>
                                        <h1 className=' text-xl font-semibold '>{purchase.description}</h1>
                                        <p className=' text-lg font-bold '> ₹ {purchase.amount}</p>
                                    </div>
                                    {/* <p className=' text-base '>Paid by: {purchase.paidBy.name}</p> */}
                                </div>
                            ))}
                        </div>
                    </div>
                )
            }

            <CreatePurches roomId={id as string} />
        </div>
    )
}

export default RoomIdPage