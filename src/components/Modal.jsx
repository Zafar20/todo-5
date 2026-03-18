import React, { useState } from 'react'
import { toast } from "react-toastify"
import { v4 } from "uuid"

const Modal = ( { closeModal, addOrChangeNoteHandler, isEdit, currentNote } ) => {
  
    let [title, setTitle] = useState(currentNote?.title ?? '')
    let [text, setText] = useState(currentNote?.text ?? '')
    
    
    const addOrChangeNote = ()  => {
      title = title.trim()
      text  = text.trim()
      if(title.length > 1 && text.length > 1) {
        const note = {
          id: currentNote ? currentNote.id :  v4(),
          title,
          text,
          date: currentNote ? currentNote.date : new Date().toLocaleDateString(),
          edited: currentNote ? true : false
        }
        addOrChangeNoteHandler(note)
        toast.success(`Заметка ${currentNote ? 'изменена' : 'добавлена'}`, {
          position: 'top-right',
          autoClose: 2000
        })
        closeModal()
      }else {
        toast.error('Минимум 2 символа для заполнения', {
          position: 'top-right',
          autoClose: 2000
        })
      }
     
    }
  
  return (
    <>
        <div className="modal" onClick={closeModal}>
            <div className="modal__box" onClick={(event) => event.stopPropagation()}>
                <h2 className="modal__box-title">
                  {isEdit ? 'Изменить' : 'Добавить'} заметку
                </h2>
                <div className="modal__box-fields">
                    <div className="modal__box-field">
                      <input 
                        placeholder="Title" 
                        type="text" 
                        className="modal__box-field-input"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                      />
                      <span className="modal__box-field-span">Title</span>
                    </div>
                    <div className="modal__box-field">
                      <input 
                        placeholder="Text" 
                        type="text" 
                        className="modal__box-field-input"
                        value={text}
                        onChange={(event) => setText(event.target.value)} 
                      />
                      <span className="modal__box-field-span">Text</span>
                    </div>
                </div>
                <div className="modal__box-buttons">
                  <button onClick={closeModal} className="modal__box-button color2">Отмена</button>
                  <button onClick={addOrChangeNote} className="modal__box-button color1">
                    { isEdit ? 'Изменить' : 'Добавить'}
                  </button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Modal