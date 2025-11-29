import { Plus, Sparkles, X } from 'lucide-react'
import React from 'react'
import { useState } from 'react'

const SkillsForm = ({data,onChange}) => {
    const [newSkill,setNewSkill]=useState("")

    const addSkill = () =>{
        if (newSkill.trim() && !data.includes(newSkill.trim())){
            onChange([...data,newSkill.trim()])
            setNewSkill("")
        }
    }

    const removeSkill = (indexToRemove) =>{
        onChange(data.filter((_,index)=>index!==indexToRemove))
    }
    const handleKeyPress=(e)=> {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    }
  return (
    <div className='space-y-4'>
        <div>
        <h3 className='flex items-center gap-2 text-lg font-semibold'>
            Skills
          </h3>
            <p className='text-sm text-gray-500'>Add your technical and soft skills here</p>

        </div>
        <div className='flex gap-2'>
            <input type='text' value={newSkill} 
            onChange={(e)=>setNewSkill(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder='Enter a skill(e.g., JavaScript, Communication)'
            className='flex-1 px-3 py-2 text-sm'/>
            <button onClick={addSkill} disabled={!newSkill.trim()} 
            className='flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white
            rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'>
            <Plus className='size-4'/>Add
            </button>

        </div>
        {data.length > 0 ?(
            <div className='flex flex-wrap gap-2'>
                {data.map((skill,index)=>(
                    <span key={index} 
                    className='flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm'>
                        {skill}
                        <button className='ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors '
                         >
                            <X className='size-3' onClick={()=>removeSkill(index)}/>

                        </button>
                    </span>
                ))}
            </div>
        ):(
           <div>
            <Sparkles className='w-10 h-10 mx-auto mb-2 text-gray-300'/>
            <p className='text-center'>No skills added yet.</p>
            <p className='text-center text-sm'> add your technical and soft skills above.</p>
           </div>
        )}
        <div className='bg-blue-50 p-3 rounded-lg'>
            <p className='text-sm text-blue-800'> <strong>
                Tip:
            </strong>
                Add 8-12 relevant skills that highlight your strengths and expertise.
            </p>
        </div>
   
    </div>
  )
}

export default SkillsForm