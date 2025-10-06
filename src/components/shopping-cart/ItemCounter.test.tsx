import { fireEvent, render, screen} from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ItemCounter from "./ItemCounter";

describe("ItemCounbter",() => {
    test("Should render with default values", () => {
        const name  = 'Product'; 
        render(<ItemCounter name={name}/>);
        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(name)).not.toBeNull();
    })
     test("Should render with custom quantity", () => {
        const name  = 'Product'; 
        const quantity = 20;
        render(<ItemCounter name={name} quantity={quantity}/>);
        expect(screen.getByText(quantity)).toBeDefined();
        expect(screen.getByText(quantity)).not.toBeNull();
    })
    test("Test event button add +1", () => {
        //!👇🏽Esto es muy volatil 
        render(<ItemCounter name="Product" quantity={10}/>);
        const [buttonAdd] = screen.getAllByRole('button'); //👈🏽Tomamos todos los botones y desestructuramos el primero que es el de add
        //disparamos evento click
        fireEvent.click(buttonAdd)
        expect(screen.getByText(11)).toBeDefined();

    })
    test("Test event button decres", () => {
        render(<ItemCounter name="Product" quantity={10}/>);
        const [,buttonDecres] = screen.getAllByRole('button'); 
        fireEvent.click(buttonDecres)
        expect(screen.getByText(9)).toBeDefined();
    })
    /*  test("Test event button decres", () => {
        render(<ItemCounter name="Product" quantity={10}/>);
        const [,buttonDecres] = screen.getAllByRole('button'); 
        fireEvent.click(buttonDecres)
        fireEvent.click(buttonDecres)
        fireEvent.click(buttonDecres)
        fireEvent.click(buttonDecres)
        fireEvent.click(buttonDecres)
        expect(screen.getByText(4)).toBeDefined();
    }) */

        test("Comprobar color cuando el contador es 1", () => {
            const quantity = 1;
            const name = 'Product';
            render(<ItemCounter name={name} quantity={quantity}/>);
            const itemText = screen.getByText(name);
            expect(itemText.style.color).toBe('blue');

        })
        test("Comprobar color cuando el contador es exactamente 2000", () => {
            const quantity = 2000;
            const name = 'Product';
            render(<ItemCounter name={name} quantity={quantity}/>);
            const itemText = screen.getByText(name);
            expect(itemText.style.color).toBe('red');

        })
})