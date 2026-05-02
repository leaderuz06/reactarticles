import { useCallback } from "react"
import { useSelector } from "react-redux"


function ValidationError() {
    const {error} = useSelector(state => state.auth)

    const errorMessage = useCallback(() => {
    if (!error) return []

    // agar backenddan errors array kelsa
    if (error.errors && Array.isArray(error.errors)) {
        return error.errors.map(err => {
            // yup ValidationError object
            if (err.path && err.errors) {
                return `${err.path}: ${err.errors.join(', ')}`
            }

            return JSON.stringify(err)
        })
    }

    // fallback
    return Object.keys(error).map(name => {
        const value = error[name]

        if (Array.isArray(value)) {
            return `${name}: ${value.join(', ')}`
        }

        return `${name}: ${value}`
    })
}, [error])
   
    return (
        error && errorMessage().map(err => (
          <div className="alert alert-danger" key={err}>
            {err}
          </div>
        ))
      )
}

export default ValidationError