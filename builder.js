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

const sidebarItems = $('sidebarItems')
const itemContainer = $('container')



const shadow = itemContainer.attachShadow({ mode: 'open' });
shadow.innerHTML = `
  <style id="style">
    :host {
      all: initial; 
      display: block;

      background: var(--bg);
      color:      var(--text1);

      --bg:    ;
      --nav:   ;
      --text1: ;
      --text2: ;
      --1st:   ;
      --2nd:   ;
    }
  </style>      
`

const sheet = shadow.getElementById('style').sheet;
const hostRule = [...sheet.cssRules].find(r => r.selectorText === ':host');
/*
      --color1:  ;
      --color2:  ;
      --bg1:     ;
      --bg2:     ;
      --main:    ;
      --2nd:     ;
*/

const parent = document.getElementById('styleItems');
parent.querySelectorAll('input').forEach((input) => {
  input.addEventListener('change', () => changeStyle());
});

function styleItems() {
    const parent = $('styleItems')
    return [...parent.querySelectorAll('input')].map(input => input.value)
}

function changeStyle() {
  const values = styleItems();
  const vars = ['--bg', '--nav', '--text1', '--text2', '--1st', '--2nd'];
  
  vars.forEach((name, i) => {
    hostRule.style.setProperty(name, values[i]);
  });
}


async function addItem(category, variantName) {
    const data = await fetch('snippet.json')
    const blocks = await data.json()

    const block = blocks[category][variantName]
    const code = block.Code

    const item = document.createElement('div')
    item.innerHTML = code
    //item.style.all = 'revert'

    shadow.append(item)
}

async function loadJson() {
    const data = await fetch('snippet.json')
    const blocks = await data.json()

    for (const [category, variants] of Object.entries(blocks)) {
        const header = document.createElement("h3")
        header.textContent = category
        header.className = 'ListHeader'
        
        const contents = document.createElement('div')
        contents.id = `${category}-items`


        for (const [variantName, details] of Object.entries(variants)) {
            const div = document.createElement('div')
            div.id = `${category}.${variantName}`
            div.className = 'ItemContainer'

            const name = document.createElement('p')
            name.classList = 'ItemStrong'
            name.textContent = variantName

            div.append(name)
            div.addEventListener('click', () => addItem(category, variantName))
            contents.append(div)
        }
        sidebarItems.append(header, contents)
    }
}

loadJson()
changeStyle()