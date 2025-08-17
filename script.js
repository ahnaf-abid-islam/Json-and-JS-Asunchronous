// Activity 1
let obj = {name : "Ahnaf", age : 10};
let json = JSON.stringify(obj);
let newObj = JSON.parse(json);

document.getElementById("result").innerHTML = newObj.name;

// ----------------------------------------------------

// Activity 2
promiseFunc = () => {
    async function add( a,b) {
        let response = await (a+b);
        display(response);
    }
    function display(response){
        document.getElementById("result2").innerHTML = response;
    }
    add(10, 20);
}