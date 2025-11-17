
       const heading =  React.createElement('h1',{id:'name'},"Hello World From React")
       // Creating a heading in the react here first argumnet is h1 second is the empty obkect third what you want to put 

        // Nested React objects
    const parent = React.createElement('div',{id:'parent'},React.createElement('div',{id:'child'},
        [React.createElement('h1',{id:'heading'},'this is the Heading'),React.createElement('h2',{id:'heading'},'this is the Second Heading')]))
        // If you wanted to two elements as siblings create a array 
  
    
      const root = ReactDOM.createRoot(document.getElementById('root'))
      root.render(parent)

  

