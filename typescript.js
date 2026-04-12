"use strict";
let new_name = "hamza";
new_name = false;
console.log(new_name);
function add(a, b) {
    console.log(a + b);
}
add(2, 3);
var array = [1, "zeeshan", true];
console.log(array);
var push_array = [1, "zeeshan"];
push_array.push("legend");
console.log(push_array);
var obj;
(function (obj) {
    obj["myname"] = "zeeshan";
    obj[obj["myage"] = 18] = "myage";
    obj[obj["myroll"] = 2037] = "myroll";
})(obj || (obj = {}));
console.log(obj.myage);
{
    bname: string,
        bmodel;
    number,
        bactive;
    boolean;
}
const bike = {
    bname: "Honda",
    bmodel: 2024,
    bactive: true
};
console.log(bike);
