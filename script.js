document.addEventListener('DOMContentLoaded', function() {
    const chatContainer = document.getElementById('chatContainer');
    const typingIndicator = document.getElementById('typingIndicator');
    
    // Conversation data
    const conversation = [
        {
            type: 'user',
            avatar: '👩',
            content: "Hi! How are you?",
            delay: 1000
        },
        {
            type: 'response',
            avatar: '👨',
            content: "Hi! I'm doing well. Currently working on some exciting portfolio projects.",
            delay: 1000
        },
        {
            type: 'user',
            avatar: '👩',
            content: "Oh, Awesome! Could you tell me more about yourself?",
            delay: 1100
        },
        {
            type: 'response',
            avatar: '👨',
            content: "I'm a Web Developer and 3D Designer based in Rajasthan, India. Currently pursuing my degree while working professionally for the past 6 months.",
            delay: 1100
        },
        {
            type: 'response',
            avatar: '👨',
            content: "I specialize in frontend development with some backend knowledge. I integrate 3D models to create immersive web experiences that captivate users.",
            delay: 1100
        },
        {
            type: 'user',
            avatar: '👩',
            content: "That's impressive! Your skills sound valuable.",
            delay: 800
        },
        {
            type: 'user',
            avatar: '👩',
            content: "Can you share where we can see more of your work or contact you?",
            delay: 800
        },
        {
            type: 'response',
            avatar: '👨',
            content: "Certainly! Check out my <a href='https://www.instagram.com/' target='_blank' class='social-link'>Instagram</a> for creative work, my <a href='https://www.linkedin.com/' target='_blank' class='social-link'>LinkedIn</a> for professional details, or <a href='mailto:your-email@example.com' class='social-link'>email me</a> directly. Let's discuss how I can add value to your project!",
            delay: 800
        }
    ];

    // Function to create a message element
    function createMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.type}`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.textContent = message.avatar;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = message.content;
        
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        
        return messageDiv;
    }

    // Function to display conversation with delays
    function displayConversation() {
        let currentDelay = 0;
        
        conversation.forEach((message, index) => {
            setTimeout(() => {
                if (message.type === 'response') {
                    typingIndicator.classList.add('active');
                    
                    setTimeout(() => {
                        typingIndicator.classList.remove('active');
                        chatContainer.appendChild(createMessage(message));
                        chatContainer.scrollTop = chatContainer.scrollHeight;
                    }, 800);
                } else {
                    chatContainer.appendChild(createMessage(message));
                    chatContainer.scrollTop = chatContainer.scrollHeight;
                }
            }, currentDelay);
            
            currentDelay += message.delay;
        });
    }

    // Start the conversation
    displayConversation();
});
