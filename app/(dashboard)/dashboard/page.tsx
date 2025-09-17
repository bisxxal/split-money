'use client'
import { getUserRooms } from '@/action/room.action';
import CreateRoom from '@/components/createRoom'
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import React from 'react'

const DashboardPage = () => {

  const { data, isLoading, isError } = useQuery({
    queryKey: ['rooms'],
    queryFn: async () => {
      return await getUserRooms()
    }
  });

   
  return (
    <div className=' w-full h-full px-20 max-md:px-4'>
      <CreateRoom />

      {
        isLoading ? <p>Loading...</p> : isError ? <p>Error loading rooms</p> : data?.status !== 200 ? <p>{data?.message}</p> :
          <div className=' mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 '>
            {
              data?.rooms?.map((room: any) => (
                <Link href={} key={room.id} className=' card rounded-3xl p-5 '>
                  <h2 className=' text-2xl font-bold mb-3 '>{room.name}</h2>
                  <p className=' mb-3 '>Members: {room.members.length}</p>
                  <p className=' mb-3 '>Purchases: {room.purchases?.length}</p>
                  <div className=' flex gap-2 flex-wrap '>
                    {
                      room.members.map((member: any) => (
                        <img key={member.id} src={member.user.image} alt={member.user.name} title={member.user.name} className=' w-10 h-10 rounded-full ' />
                      ))
                    } 
                  </div>
                </Link>
              ))
            }
           
          </div>
      }


    </div>
  )
}

export default DashboardPage