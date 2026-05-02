export const setItem = (key, data) => {
    try {
        localStorage.setItem(key, data)
    } catch (error) {
        console.log('error with saving data')
    }
}

export const getItem = (key) => {
    try {
      return localStorage.getItem(key)
    } catch (error) {
        console.log('error with getting data')
    }
}

export const removeItem = (key) => {
    try {
        localStorage.removeItem(key)
    } catch (error) {
        console.log(error)
    }
}