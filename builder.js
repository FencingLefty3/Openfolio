const $ = (id) => document.getElementById(id)

//nav//


//nav > sideplanel//
const sidebar = $('sidebar')
const resizer = $('sidebarResize')

resizer.addEventListener('mousedown', (e) => {
    e.preventDefault()

    const startX = e.clientX
    const startWith = sidebar.getBoundingClientRect().width

    const onMouseMove = (MouseEvent) => {
        const newWidth = startWith + (MouseEvent.clientX - startX)
        if (newWidth > 100 && newWidth < 1000) {
            sidebar.style.width = `${newWidth}px`
        }
    }

    const onMouseUp = () => {
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('mouseup', onMouseUp)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
})

//nav > load//
