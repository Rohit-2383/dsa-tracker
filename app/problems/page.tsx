
import Switch from '@mui/material/Switch';

export default function ProblemsPage() {

  const problemsArr = [
  { "title": "Two Sum", "difficulty": "Easy", "solved": false },
  { "title": "Contains Duplicate", "difficulty": "Easy", "solved": false },
  { "title": "Valid Anagram", "difficulty": "Easy", "solved": false },
  { "title": "Top K Frequent", "difficulty": "Medium", "solved": false },
  { "title": "Product of Array Except Self", "difficulty": "Medium", "solved": false }
]

function handleSolveChangeEvent(titleId:string){

   problemsArr.map(item=>(
    item.title ===titleId ? {...item,solved:!item.solved}:item
   ))

}

  return (
   <>
   {problemsArr.map(item=>(
    <div className="flex justify-between" key={item.title}>
      <div>{item.title}</div>
      <div>{item.difficulty}</div>
      {/* <div>{item.solved}</div> */}
      <Switch
  checked={item.solved}
  onChange={()=>handleSolveChangeEvent(item.title)}
  slotProps={{ input: { 'aria-label': 'controlled' } }}
/>
    </div>
   ))}
   </>
  )
}
