import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';

//we have one type of parameter for component known as props.
//Props stands for properties. Props is an object and each attribute we give to our component becomes a property in our props object
//This parameter is taking the properties (message and sender) out of the props object and making them set equal to their value as a variable.
export function ChatMessage({ message, sender }){
  //These three lines below all do the same things and the parameter we have in the component above.
  //These are just longer ways to write it
  //const message = props.message;
  //const sender = props.sender;
  //const { message, sender } = props;

  /*
  if(sender === 'robot'){
    return (
      <div>
        <img src="robot.png" width="50" />
        {message}
      </div>
    );
  }
  */

  return (
    //This is called the guard opperator. If the statement on the left is true then the statement on the right of the && will be exceuted.
    //In out case if sender = robot then we create <img> of robot then create its message.
    //We can see curly brackets, these allow us to insert JavaScript within our HTML.
    //then once inside the {} if we want to put more html we need to use () if we want html on multiple lines.
    <div className={
      sender === 'user' 
      ? 'chat-message-user' 
      : 'chat-message-robot'
    }>
      {sender === 'robot' && (
        <img className="chat-message-profile" src={RobotProfileImage} />
      )}
      <div className="chat-message-text">
        {message}
      </div>
      {sender === 'user' && (
        <img className="chat-message-profile" src={UserProfileImage} />
      )}
    </div>
  );
}