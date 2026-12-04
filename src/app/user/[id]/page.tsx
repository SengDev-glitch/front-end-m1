

import React from 'react'

export default async function UserDetailPage({
        params
    } : {
        params: Promise<{id:number}>
    }) {

          const {id} = await params;
  return (
  
    <div>user id : {id}</div>
  )
}
