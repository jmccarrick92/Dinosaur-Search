/*
Dinosaur Search
Last edited by: J. McCarrick 11/23/2025
*/

import { dinosaurs } from "../assets/data";

// ListData component receives a 'value' prop, which is used to filter the dinosaurs
export default function ListData({ value }) {
  // Filter the dinosaurs array based on the 'value' prop (dinosaur type)
  const dinosaurList = dinosaurs.filter(
    (dinosaur) =>
      dinosaur.type.toLocaleLowerCase() === value.toLocaleLowerCase()
  );

  // Map over the filtered dinosaur list to create table rows
  const rowItems = dinosaurList.map(dinosaur=>
        <tr key={dinosaur.id}> {/* Each row has a unique key based on dinosaur id */}
            <td className='text-start'>
                {/* If dinosaur has an image, display it; otherwise, display 'No Image' */}
                {dinosaur.image ? <img src={dinosaur.image} alt={dinosaur.name} style={{width: "400px"}} /> : 'No Image'}
            </td>
            <td className='text-start'>
                {/* Display the dinosaur's name */}
                {dinosaur.name}
            </td>
            <td className='text-start'>
                {/* Display the dinosaur's speciality */}
                {dinosaur.speciality}
            </td>
        </tr>
    );
    // Return the array of table row items
    return rowItems;
}
