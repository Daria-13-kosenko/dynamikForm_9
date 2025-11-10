import React from 'react'
import styles from '../components/DynamicForm.module.css'
import { useForm } from 'react-hook-form'

function DynamicForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  const firstFieldValue = watch('firstField')
  const onSubmit = (data) => {
    console.log('Form Data:б', data)
    alert('Форма отправлена, смотри в консоль')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.inputBlock}>
        <label>Firs field</label>
        <input
          {...register('firstField', { required: 'This field is required' })}
        ></input>
        {errors.firstField && (
          <p className={styles.error}>{errors.firstField.message}</p>
        )}
      </div>
      {firstFieldValue === 'yes' && (
        <div className={styles.inputBlock}>
          <label>Second field</label>
          <input
            {...register('secondField', { required: 'Enter second field' })}
          ></input>
          {errors.secondField && (
            <p className={styles.error}>{errors.secondField.message}</p>
          )}
        </div>
      )}
      <button type="submit" className={styles.button}>
        Send
      </button>
    </form>
  )
}
export default DynamicForm
