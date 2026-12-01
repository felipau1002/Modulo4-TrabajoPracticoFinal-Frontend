import { useState } from "react"

function useToggle(valorInicial = false) {
    
    const [isOn, setIsOn] = useState(valorInicial)

    const toggle = () => {
        setIsOn((prev) => !prev)
    }

    return{ isOn, toggle }
}

export default useToggle