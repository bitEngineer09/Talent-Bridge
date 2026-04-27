import { createContext, useState } from "react";

export const BookedContext = createContext();

export const BookedProvider = ({ children }) => {
  const [bookedServices, setBookedServices] = useState([]);

  const addBooking = (booking) => {
    setBookedServices((prev) => [...prev, booking]);
  };

  return (
    <BookedContext.Provider value={{ bookedServices, addBooking }}>
      {children}
    </BookedContext.Provider>
  );
};
