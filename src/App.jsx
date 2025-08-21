import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'

function App(){
  //We are saving the data in an array with objects.
  //we need to save this data in 'state'.
  //This means when we update the data later with our setChatMessages variable it will also update the html
  //React.useState is an array that contains two values.
  //The first is the current data we have saved. We are saving that data to a variable so it can be .map() and rendered late
  //The second value is a function that can update the data.
  //We are going to use array destructuring which allows us to get both the first and second value of the array on one line.
  //chatMessages will get our first value from the React.useState array, and setChatMessages will get our second value.
  const [chatMessages, setChatMessages] = useState([{
    message: 'Welcome User!',
    sender: 'robot',
    id: 'id1'
  }]);
  //const chatMessages = array[0];
  //const setChatMessages = array[1];
  //const [chatMessages, setChatMessages] = array;

  //we then return the compenent for the input and ChatMessages.
  return (
    <div className="app-container">
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
