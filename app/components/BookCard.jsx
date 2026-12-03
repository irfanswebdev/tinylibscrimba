import { CiHeart } from "react-icons/ci";
import bookImg from "@/public/hero-image-square.png";
export default function BookCard({ book }) {
  return (
    <card className="flex flex-col gap-3 border rounded-2xl">
      <div>
        <img src={bookImg.src} alt="" />
      </div>
      <h1 className="font-bold text-xl">{book.name}</h1>
      <div className="border rounded-3xl p-3">
        <span>{book.category}</span>
      </div>
      <div>
        <span>
          <CiHeart />
          {book.likes}
        </span>
      </div>
    </card>
  );
}
