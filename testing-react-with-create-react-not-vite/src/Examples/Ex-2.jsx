import logo from './logo.svg';
import './App.css';

function App() {
   let a = 2
   let b = 3
   return (
      <div className="App">
         <ul>
            <li>Apple</li>
            <li>Orange</li>
            <li>Grapes</li>
            <li>Mango</li>
         </ul>
         <h1 data-testid="heading1">I am heading 1</h1>
         <span data-testid="span1">{a + b}</span>
      </div>
   );
}

export default App;


import { getByRole, render, screen } from '@testing-library/react';
import App from './App';

//write test that checks if the list items which have fruits name of length greater than 3

test("renders 3 fruits as list items", () => {
   render(<App />)
   const listItems = screen.getAllByRole('listitem')
   expect(listItems.length).toBeGreaterThanOrEqual(3)
})

//check for heading
test("check for heading", () => {
   render(<App />)
   const heading = screen.getByTestId("heading1")
   expect(heading).toBeInTheDocument();
})




//check for the correct sum
test("check for the correct sum", () => {
   render(<App />)
   const span = screen.getByTestId("span1")
   expect(span.textContent).toBe("5");

})