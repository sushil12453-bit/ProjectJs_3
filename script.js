const filters = {
  brightness:{ value:100, min:0, max:200, unit:"%" },
  contrast:{ value:100, min:0, max:200, unit:"%" },
  saturation:{ value:100, min:0, max:200, unit:"%" },
  hueRotation:{ value:0, min:0, max:360, unit:"deg" },
  blur:{ value:0, min:0, max:20, unit:"px" },
  grayscale:{ value:0, min:0, max:100, unit:"%" },
  sepia:{ value:0, min:0, max:100, unit:"%" },
  opacity:{ value:100, min:0, max:100, unit:"%" },
  invert:{ value:0, min:0, max:100, unit:"%" },
};

const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");

const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-btn");

const filtersContainer = document.querySelector(".filters");
const presetsContainer = document.querySelector(".presets");

let image = null;

/* ---------- FILTER UI GENERATOR ---------- */

function createFilterElement(name, unit, value, min, max){
  const div = document.createElement("div");
  div.classList.add("filter");

  const p = document.createElement("p");
  p.innerText = name;

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;

  input.addEventListener("input", ()=>{
    filters[name].value = input.value;
    applyFilters();
  });

  div.appendChild(p);
  div.appendChild(input);

  return div;
}

function createFilters(){
  filtersContainer.innerHTML = "";

  Object.keys(filters).forEach(key=>{
    const f = filters[key];
    filtersContainer.appendChild(
      createFilterElement(key,f.unit,f.value,f.min,f.max)
    );
  });
}

createFilters();

/* ---------- IMAGE LOAD ---------- */

imgInput.addEventListener("change", e=>{
  const file = e.target.files[0];
  if(!file) return;

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = ()=>{
    image = img;
    const placeholder = document.querySelector(".placeholder");

    placeholder.style.display = "none";
    imageCanvas.style.display = "block";

    imageCanvas.width = img.width;
    imageCanvas.height = img.height;

    canvasCtx.drawImage(img,0,0);
  };
});

/* ---------- APPLY FILTERS ---------- */

function applyFilters(){
  if(!image) return;

  canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height);

  canvasCtx.filter = `
    brightness(${filters.brightness.value}%)
    contrast(${filters.contrast.value}%)
    saturate(${filters.saturation.value}%)
    hue-rotate(${filters.hueRotation.value}deg)
    blur(${filters.blur.value}px)
    grayscale(${filters.grayscale.value}%)
    sepia(${filters.sepia.value}%)
    opacity(${filters.opacity.value}%)
    invert(${filters.invert.value}%)
  `;

  canvasCtx.drawImage(image,0,0);
}

/* ---------- RESET ---------- */

resetButton.addEventListener("click", ()=>{
  Object.keys(filters).forEach(key=>{
    filters[key].value = (key==="opacity") ? 100 :
                         (key==="hueRotation" || key==="blur" || key==="invert" || key==="sepia" || key==="grayscale") ? 0 : 100;
  });

  createFilters();
  applyFilters();
});

/* ---------- DOWNLOAD ---------- */

downloadButton.addEventListener("click", ()=>{
  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = imageCanvas.toDataURL();
  link.click();
});

/* ---------- PRESETS ---------- */

const presets = {
  drama:{ brightness:95, contrast:140, saturation:120, hueRotation:0, blur:0, grayscale:0, sepia:10, opacity:100, invert:0 },
  vintage:{ brightness:105, contrast:90, saturation:80, hueRotation:10, blur:1, grayscale:10, sepia:60, opacity:100, invert:0 },
  oldSchool:{ brightness:90, contrast:110, saturation:0, grayscale:90, sepia:20, blur:0, hueRotation:0, opacity:100, invert:0 },
  cinematic:{ brightness:90, contrast:130, saturation:110, hueRotation:-10, sepia:15, opacity:100 },
  warmGlow:{ brightness:110, contrast:105, saturation:130, sepia:35 },
  coolFade:{ brightness:105, contrast:90, saturation:85, hueRotation:190, grayscale:10 },
  noir:{ brightness:80, contrast:160, saturation:0, grayscale:100 },
  sharpenPop:{ brightness:100, contrast:150, saturation:140 },
  softMatte:{ brightness:110, contrast:85, blur:1, sepia:10 },
  retroFilm:{ brightness:95, contrast:105, saturation:85, sepia:50, blur:1 },
  hdrPunch:{ brightness:95, contrast:170, saturation:140 }
};

Object.keys(presets).forEach(name=>{
  const btn = document.createElement("button");
  btn.classList.add("btn",name);
  btn.innerText = name;

  btn.addEventListener("click", ()=>{
    const preset = presets[name];

    Object.keys(preset).forEach(filter=>{
      filters[filter].value = preset[filter];
    });

    createFilters();
    applyFilters();
  });

  presetsContainer.appendChild(btn);
});




/*const filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%"
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%"
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%"
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg"
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px"
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%"
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%"
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%"
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%"
  },

}

const imageCanvas = document.querySelector("#image-canvas")
const imgInput = document.querySelector("#image-input")
const canvasCtx = imageCanvas.getContext("2d")
const resetButton = document.querySelector("#reset-btn")
const downloadButton = document.querySelector("#download-btn")
const presetsContainer = document.querySelector(".presets")

let file = null
let image = null


const filtersContainer = document.querySelector(".filters")

function createFilterElement(name, unit = "%", value, min, max){
    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input", (event)=>{
      filters[ name ].value = input.value
      applyFilters()
      
    })

    return div
}

function createFilters(){
   
  Object.keys(filters).forEach(key => {
   
   const filterElement = createFilterElement(key, filters[ key ].unit, filters[ key ].value, filters[ key ].min, filters[ key ].max)
   filtersContainer.appendChild(filterElement)

  })

}

createFilters()

imgInput.addEventListener("change", (event) => {

  const file =  event.target.files[ 0 ]
  const imagePlaceholder = document.querySelector(".placeholder")
  imageCanvas.style.display = "block"
  imagePlaceholder.style.display = "none"

  const img = new Image()
  img.src = URL.createObjectURL(file)

  img.onload = () => {
    image = img
    imageCanvas.width =  img.width
    imageCanvas.height = img.height
    canvasCtx.drawImage(img, 0, 0)
  }

})


function applyFilters(){

  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)

  canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
  `.trim()
  canvasCtx.drawImage(image, 0, 0)

}

resetButton.addEventListener("click", () => {
 filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%"
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%"
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%"
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg"
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px"
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%"
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%"
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%"
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%"
  },
 }

 applyFilters()

 filtersContainer.innerHTML = ""
 createFilters()

})

downloadButton.addEventListener("click", () => {
   const link = document.createElement("a")
   link.download = "edited-image.png"
   link.href = imageCanvas.toDataURL()
   link.click()
})


const presets = {
  drama: {
    brightness: 95,
    contrast: 140,
    saturation: 120,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 10,
    opacity: 100,
    invert: 0
  },

  vintage: {
    brightness: 105,
    contrast: 90,
    saturation: 80,
    hueRotation: 10,
    blur: 1,
    grayscale: 10,
    sepia: 60,
    opacity: 100,
    invert: 0
  },

  oldSchool: {
    brightness: 90,
    contrast: 110,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 90,
    sepia: 20,
    opacity: 100,
    invert: 0
  },

  cinematic: {
    brightness: 90,
    contrast: 130,
    saturation: 110,
    hueRotation: -10,
    blur: 0,
    grayscale: 0,
    sepia: 15,
    opacity: 100,
    invert: 0
  },

  warmGlow: {
    brightness: 110,
    contrast: 105,
    saturation: 130,
    hueRotation: 8,
    blur: 0,
    grayscale: 0,
    sepia: 35,
    opacity: 100,
    invert: 0
  },

  coolFade: {
    brightness: 105,
    contrast: 90,
    saturation: 85,
    hueRotation: 190,
    blur: 0,
    grayscale: 10,
    sepia: 0,
    opacity: 100,
    invert: 0
  },

  noir: {
    brightness: 80,
    contrast: 160,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    opacity: 100,
    invert: 0
  },

  sharpenPop: {
    brightness: 100,
    contrast: 150,
    saturation: 140,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0
  },

  softMatte: {
    brightness: 110,
    contrast: 85,
    saturation: 90,
    hueRotation: 0,
    blur: 1,
    grayscale: 0,
    sepia: 10,
    opacity: 100,
    invert: 0
  },

  retroFilm: {
    brightness: 95,
    contrast: 105,
    saturation: 85,
    hueRotation: 5,
    blur: 1,
    grayscale: 5,
    sepia: 50,
    opacity: 100,
    invert: 0
  },

  hdrPunch: {
    brightness: 95,
    contrast: 170,
    saturation: 140,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0
  }
};

Object.keys(presets).forEach(presetName => {
  const presetButton = document.createElement("button")
  presetButton.classList.add("btn")
  presetButton.innerText = presetName
  presetsContainer.appendChild(presetButton)

  presetButton.addEventListener("click", () => {
      const preset  = presets[ presetName ]

      Object.keys(preset).forEach(filterName => {
        filters[ filterName ].value = preset[ filterName ]
      })
      applyFilters()
      filtersContainer.innerHTML = ""
      createFilters()
  })
})*/
