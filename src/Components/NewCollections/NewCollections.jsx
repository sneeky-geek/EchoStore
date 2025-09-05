import React from 'react'
import './NewCollections.css'
import new_collections from '../Frontend_Assets/new_collections'
import Item from '../Item/item'


function NewCollections() {
  return (
    <div className='new-collections'>
        <h1>
            NEW COLLECTIONS
            <hr />
            <div className='collections'>
                {new_collections.map((item,i)=>{
                    return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                })}
            </div>
        </h1>
    </div>
  )
}

export default NewCollections