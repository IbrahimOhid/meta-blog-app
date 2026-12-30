import  { createContext, useState } from 'react'
export const BlogContext = createContext()

const BlogProvider = ({children}) => {
    const [searchTerm, setSearchTerm] = useState("")
  return (
    <BlogContext.Provider value={{searchTerm, setSearchTerm}}>
        {children}
    </BlogContext.Provider>
  )
}

export default BlogProvider;