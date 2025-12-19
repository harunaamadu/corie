import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default async function ShopPage() {
  const snapshot = await getDocs(collection(db, "products"));

  const products = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));

  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {products.map((product: any) => (
        <div key={product.id}>
          <img src={product.images[0]} alt={product.name} />
          <h3>{product.name}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}
