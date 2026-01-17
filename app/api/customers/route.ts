

const customers = [
  {id: 1, name: "jhon doe", age: 30},
  {id: 2, name: "jhon doe", age: 25},
  {id: 3, name: "jhon doe", age: 40}
]

export async function GET(request: Request) {
  return new Response(JSON.stringify(customers),{
    headers: {
      "content-type" : "application/json"
    }
  });
}

export async function POST(request: Request){
  const {name, age} = await request.json();
  const newCustomer = {
    id: customers.length + 1,
    name,
    age
  };
  customers.push(newCustomer);
  return new Response(JSON.stringify(newCustomer),{
    headers: {
      "content-type" : "application/json"
    }
  });
}