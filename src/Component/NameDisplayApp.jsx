import React from 'react'
import { useState } from 'react'
import './style.css'

function NameDisplayApp() {
    const [names, setNames] = useState('')

    return (
        <>
            <div className='wrapper'>
              <h1>Challenge-2 Name Display</h1>
                <div>
                    <input type="text" value={names}
                        placeholder='Enter Your Name'
                        onChange={(e) => setNames(e.target.value)}
                    />
                </div>

                <div className='output'><p>{names}</p></div>
            </div>
        </>
    )
}

export default NameDisplayApp