
import { createCarAction } from "./actions";

export default function CreateCarPage() {
    return (
        <form action={createCarAction}>
            <div>
                <input name="brand" placeholder="brand" />
            </div>
            <div>
                <input name="price" type="number" placeholder="price" />
            </div>
            <div>
                <input name="year" type="number" placeholder="year" />
            </div>
            <button type="submit">save car</button>
        </form>
    );
}
