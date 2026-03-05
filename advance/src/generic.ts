interface llm {
  number :number,
  str :string,

}
interface llm2 {
  number2 :number,
  str2:string,

}


function z1 <T extends llm , U extends llm2>(param :T,param2  :U):T & U{

return {...param ,...param2}
}


console.log(z1({number:90,str :"coder"},{number2:70,str2 :"trader"}))
