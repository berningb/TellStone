import { useParams } from 'react-router-dom'

function Cemetery() {
  const { id } = useParams()
  return (
    <div className="min-h-screen bg-stone-100 p-8">
      <h1 className="font-serif text-3xl text-stone-800">Cemetery</h1>
      <p className="mt-2 text-stone-600">Cemetery detail for: {id}</p>
    </div>
  )
}

export default Cemetery
