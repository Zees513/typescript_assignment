let new_name:string = "hamza";
new_name = false;
console.log(new_name)

function add(a:number , b:number) {
    console.log(a  +b)
}
add(2,3)

var array:[number,string,boolean] = [1,"zeeshan",true]
console.log(array)

var push_array :[number,string] = [1,"zeeshan"]
push_array.push("legend")
console.log(push_array)


enum obj {
    myname = "zeeshan",
    myage = 18,
    myroll = 2037
}

console.log(obj.myage)

interface Bike = {
    bname: string,
    bmodel: number,
    bactive: boolean
}

const bike: Bike = {
    bname: "Honda",
    bmodel: 2024,
    bactive: true
}

console.log(bike)

