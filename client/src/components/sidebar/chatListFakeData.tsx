import doja from "../../assets/doja.jpg";
import pitoo from "../../assets/pitoo.jpg";
import bow from "../../assets/bow.jpg";
import avatar from "../../assets/avatar.jpg";

/* Data Structure:
Chats, messages, and users will be stored in their own collections in MongoDB. 
This allows for optimization especially with storing larger chats and not having to store a lot of the same avatarURL

Chat{
members: [array of user references],
chatPictureURL: string , <-- in 1to1 displays other persons avatar, in groups dispays selected group pic or default
lastMessage: string, <-- for sidebar preview
lastMessageAt: Date, <-- for sorting chats be most recent
}

Users{
displayName: string, <-- required
avatarURL: string, <-- starts as null
}

Messages{
chatId: reference to chatID. Use .populate to match this ID with chat object
senderId: reference to userID. Use .populate to match this ID with user object
messageText: string, <-- the individual message itself
}

Chats, Users, and Messages will are mongoose models with timestamps enabled
*/

/* In the future, the Chat() will take in the activeChatID and use it to retrieve the chat and messages object with their users.
use buildMessage(chat.messages) to build the messages, the be allowed to read the chat object for anything else*/

const chats = [
  {
    // members:
    id: 1,
    title: "Doja Cat",
    chatPictureURL: doja,
    lastMessage: "Hey how are you today friend?",
    // lastMessageAt: Date.now()
  },
  {
    // members:
    id: 2,
    title: "Dark Pit",
    chatPictureURL: pitoo,
    lastMessage: "Sounds like a skill issue honestly",
  },
  {
    // members:
    id: 3,
    title: "Bow",
    chatPictureURL: bow,
    lastMessage: "Meh, I don't really care",
  },
  {
    // members:
    id: 4,
    title: "Unkown",
    chatPictureURL: avatar,
    lastMessage: "We're calling about your car's extended warranty",
  },
];

export default chats;
