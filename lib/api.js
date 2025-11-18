import axios from 'axios'
const base = process.env.NEXT_PUBLIC_API_BASE || ''
export default {
  get:(p,c)=>axios.get(base+'/api/v1'+p,c),
  post:(p,d,c)=>axios.post(base+'/api/v1'+p,d,c),
  patch:(p,d,c)=>axios.patch(base+'/api/v1'+p,d,c),
  delete:(p,c)=>axios.delete(base+'/api/v1'+p,c),
}