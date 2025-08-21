import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';

//This is a component in React. Written just like a function but uses PascalCase with a Capital letter to start the name.
export function ChatInput({ chatMessages, setChatMessages }){
  const [inputText, setInputText] = useState('');

  function saveInputText(event){
    setInputText(event.target.value);
  }

  //whenever we modify or update the chatMessages array we need to first copy its data.
  //we need to use the ...spread operator to copy the chatMessages array

  function sendMessage(){
    const newChatMessages =[
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      },
    ];

    setChatMessages(newChatMessages);

    const response = Chatbot.getResponse(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      },
    ]);

    setInputText('');
  }

  return (
    //JSX is strict and needs closing tags but bc <input> doesnt usually have one we can just put a space and /> to end the tag.
    //We put the input and button inside a fragrement. This is just empty tags wrapped around them.
    //onChange allows us to see when anything changes within our function.
    //in our ChatInput component we give it a function with an event parameter. This event parameter is an object.
    //we can use dot notation to attatch target to it whihc lets us see the element the event is attatched to.
    //we can then set value for that target to get the value out of the element.
    <div className="chat-input-container">
      <input 
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText} 
        value={inputText}
        className="chat-input"
      />
      <button className="send-button" onClick={sendMessage} >Send</button>
    </div>
  );
}