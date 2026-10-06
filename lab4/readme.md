# Express

1. create project folder
2. goto project and open terminal
3. execute `npm init -y`
4. install `npm i nodemon -D`
5. install `npm i express`
6. open package.json
   a. change `"type": "module"`
   b. update script {
      "start": "node prg1.js",
      "dev": "nodemon prg1.js"
   }

7. create prg1.js in folder
8. add folderName/node_modules in .gitignore
9. send -> send method / function is used to revert back contents to the client it maay be HTML , JSON , HTML file, plain text.
we can also add status code with status function it can be chain with send function
# MAP 
this function isuse d to iterate any array it must return new array

```
aray.map((item)=>{
   return
})

array.map((item)=>())

```
in first function we have touse explicite keyword where as syntax two is not requires exclude number of properties from any json object
const { p1,p2,...rest} = product;
log(rest);

# SEARCH
to search any item in json array we use find method it will return null on unsuccessfull or object on successfull .
array.find((item)=>item.id===id;)