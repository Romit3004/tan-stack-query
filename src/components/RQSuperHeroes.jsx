import React from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

export default function RQSuperHeroes() {

  const {isLoading , data , error , isError} = useQuery({
    queryKey : ["super-heroes"] ,
    queryFn :  () => axios.get('http://localhost:4000/superheroes')
  })

  if (isLoading) {
    return <h2>Loading...</h2>
  }

  if (isError){
    return <h2>{error.message}</h2>
  }

  return (
    <>
    <h2>RQ Super Heroes</h2>
    {data?.data?.map(hero => {
      return <div key={hero.name}>{hero.name}</div>
    })}
    </>
  )
}
