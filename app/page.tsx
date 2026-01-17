import api from "@/lib/api";

export default async function Home() {
  console.log("hello server")
  // const customers = await fetch("http://localhost:3000/api/customers");
  // const data = await customers.json();
  // console.log(data)

  // const customers = await api.get("/api/customers");
  // const data = customers.data;
  // console.log(data);

  const customers = await api.get("/api/customers").then(res => res.data).catch(err => {
    console.error("Error fetching customers", err);
    return [];
  })

  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <h1>Customers</h1>
      {/* <ul>
        {data.map((customer: { id: number; name: string }) => (
        <li key={customer.id}>{customer.name}</li>
      ))}
      </ul> */}
      <ul>
        {customers.map((customer: { id: number; name: string }) => (
        <li key={customer.id}>{customer.name}</li>
      ))}
      </ul>
    </div>
  );
}
