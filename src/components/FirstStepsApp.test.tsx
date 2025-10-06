import { afterEach, describe, expect, test, vi } from "vitest";
import FirstStepsApp from "./FirstStepsApp";
import { render, screen } from "@testing-library/react";

const mockItemCounter = vi.fn((_props: unknown) => {
  return <div data-testid="ItemCounter" />;
});

vi.mock("./shopping-cart/ItemCounter", () => ({
  default: (props: unknown) => mockItemCounter(props),
}));

//mock
/* vi.mock("./shopping-cart/ItemCounter", () => ({
  default: (props: {name: string, quantity: number}) => ( //https://vitest.dev/api/vi.html#vi-mock🌐
    <div data-testid="ItemCounter">
        {props.name} - {props.quantity}
    </div>
  )
}));
 */

describe("FirstStepsApp", () => {
  //🌐https://vitest.dev/api/#aftereach
  afterEach(() => {
    vi.clearAllMocks();
    /*  Registra una devolución de llamada que se ejecutará una vez completadas todas las pruebas del contexto actual. 
    Si la función devuelve una promesa, Vitest esperará hasta que se resuelva la promesa antes de continuar. */
  });

  test("Should match snapshoot", () => {
    const { container } = render(<FirstStepsApp />);
    expect(container).toMatchSnapshot();
  });

  test("render la cantidad correcta de itemcounter components", () => {
    render(<FirstStepsApp />);
    const itemCounters = screen.getAllByTestId("ItemCounter");

    expect(itemCounters.length).toBe(5);
  });

  test("Verificar que ItemCounter se llame con los argumentos correctos", () => {
    render(<FirstStepsApp />);
    expect(mockItemCounter).toHaveBeenCalledTimes(5);
    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "Iphone",
      quantity: 2000,
    });
    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "Galaxi",
      quantity: 1988,
    });
    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "Xbos",
      quantity: 6567,
    });
    //TODO: Completar las otras dos llamadas
    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "Laptop",
      quantity: 767,
    });
    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "DesktopPC",
      quantity: 1289,
    });
  });
});
