/**
 * LESSON DATA — Indian Context & Vernacular Support
 * Each lesson is self-contained with intro, demo steps, sandbox scenario,
 * confidence check questions, and a real-world action suggestion.
 */

const lessons = [
    {
        id: 1,
        day: 1,
        title: 'Your Phone is Your Friend',
        subtitle: 'Device Basics & Calls',
        emoji: '📱',
        color: '#2D7A4F',
        intro: {
            greeting: 'Namaste! Welcome to your first step.',
            message: 'Today we will learn how to turn on your phone, find things on the screen, and make a phone call to someone like your friend Suresh or Ravi. Don\'t worry — we will go nice and slow.',
            voiceScript: 'Namaste! Welcome to your very first step on this journey. We are going to learn the basics of your phone. How to turn it on, how to find things on the screen, and how to make a phone call. Don\'t worry at all. We will go nice and slow. This is a safe place to practice.'
        },
        demo: [
            {
                title: 'The Home Screen',
                description: 'When you turn on your phone, you see the Home Screen. It has small pictures called "icons." Each icon opens something different — like a door to a room in your house.',
                voiceScript: 'When you turn on your phone, you see the Home Screen. It has small pictures on it. These small pictures are called icons. Each icon opens something different. Think of each icon like a door that takes you to a different room.',
                visual: 'home_screen'
            },
            {
                title: 'Tapping',
                description: 'To open something, gently tap it once with your finger. You don\'t need to press hard — just a light touch, like checking if a container is hot.',
                voiceScript: 'To open something on your phone, you gently tap on it once with your finger. You do not need to press hard at all. Just a light, gentle touch is enough.',
                visual: 'tapping'
            },
            {
                title: 'The Phone Icon',
                description: 'To make a call, look for the green phone icon. Tap it once to open your list of friends and family.',
                voiceScript: 'To make a phone call, look for the green phone icon. It looks like an old telephone handset. When you find it, tap it once to open it.',
                visual: 'phone_icon'
            },
            {
                title: 'Dialing a Number',
                description: 'Tap each number one at a time. Then tap the green call button to talk to your loved ones.',
                voiceScript: 'After you open the Phone app, you will see big number buttons. Tap each number one at a time to type in the phone number. Then, tap the green call button to make your call.',
                visual: 'dialer'
            }
        ],
        sandbox: {
            type: 'dialer',
            title: 'Let\'s Practice Calling Suresh!',
            instruction: 'Follow the glowing circle to dial 555.',
            steps: [
                { target: 'phone-app', hint: 'Tap the green Phone icon', successMessage: 'Great job! You opened the Phone!' },
                { target: 'digit-5', hint: 'Now tap the number 5', successMessage: 'That\'s right!' },
                { target: 'digit-5', hint: 'Tap 5 again', successMessage: 'You\'re doing great!' },
                { target: 'digit-5', hint: 'One more 5', successMessage: 'Almost there!' },
                { target: 'call-button', hint: 'Now tap the green Call button', successMessage: 'Wonderful! You just made a phone call! 🎉' }
            ]
        },
        quiz: [
            {
                question: 'What do you do to open something on your phone?',
                options: ['Shake the phone', 'Tap it gently with your finger', 'Blow on the screen'],
                correct: 1,
                feedback: 'A gentle tap is all you need.'
            },
            {
                question: 'What does the green phone icon do?',
                options: ['Takes a photo', 'Opens the phone to make a call', 'Plays music'],
                correct: 1,
                feedback: 'The green phone icon lets you make calls to family.'
            }
        ],
        realWorldAction: {
            title: 'Try This Today!',
            description: 'Try calling a family member or friend. Use the green phone icon, dial their number, and say hello!',
            emoji: '☎️'
        },
        badge: {
            name: 'First Call',
            emoji: '📞'
        }
    },

    {
        id: 2,
        day: 2,
        title: 'Sending Messages',
        subtitle: 'Messaging & Family',
        emoji: '💬',
        color: '#5B6ABF',
        intro: {
            greeting: 'Welcome back! Day 2 — you\'re doing great!',
            message: 'Today we will learn how to send a text message to someone like your daughter or grandson. It\'s like writing a short letter that arrives instantly!',
            voiceScript: 'Welcome back! Today we will learn how to send a text message. It is like writing a very short letter that arrives instantly. Let\'s get started!'
        },
        demo: [
            {
                title: 'The Messages Icon',
                description: 'Look for the blue Messages icon. It usually looks like a speech bubble. Tap it to see your messages.',
                voiceScript: 'Look for the Messages icon on your home screen. It usually looks like a speech bubble. Tap it once to open your messages.',
                visual: 'messages_icon'
            },
            {
                title: 'Typing "Hello"',
                description: 'A keyboard will appear. Tap the buttons to type your message. We will practice typing "Hello" to Asha.',
                voiceScript: 'A keyboard will appear at the bottom of your screen. To type your message, tap each letter one at a time. It is just like a small typewriter on your screen.',
                visual: 'keyboard'
            }
        ],
        sandbox: {
            type: 'messaging',
            title: 'Message Asha!',
            instruction: 'Follow the glowing circle to send "Hello" to Asha.',
            steps: [
                { target: 'messages-app', hint: 'Tap the Messages icon', successMessage: 'You opened Messages!' },
                { target: 'new-message-btn', hint: 'Tap "New Message"', successMessage: 'Great! Now you can write.' },
                { target: 'message-input', hint: 'Tap the text area to start typing', successMessage: 'The keyboard appeared!' },
                { target: 'type-hello', hint: 'Tap "Hello" to type it', successMessage: 'You typed your message!' },
                { target: 'send-btn', hint: 'Tap the Send button', successMessage: 'Message sent to Asha! 🎉' }
            ]
        },
        quiz: [
            {
                question: 'What does the Messages icon look like?',
                options: ['A camera', 'A speech bubble', 'A globe'],
                correct: 1,
                feedback: 'The speech bubble icon is for sending messages.'
            }
        ],
        realWorldAction: {
            title: 'Try This Today!',
            description: 'Send a text message to someone you trust. Say "I am learning to text!"',
            emoji: '✉️'
        },
        badge: {
            name: 'First Message',
            emoji: '💌'
        }
    },

    {
        id: 3,
        day: 3,
        title: 'Seeing Faces',
        subtitle: 'Camera & Video Calls',
        emoji: '📸',
        color: '#D4930D',
        intro: {
            greeting: 'Day 3 — let\'s see some smiles!',
            message: 'Today we will learn to take a photo of your garden or grandchildren. We will also learn how to make a video call to see your family face to face!',
            voiceScript: 'Day 3! Today we will learn how to take a photo and how to make a video call so you can see your family face to face, even when they are far away!'
        },
        demo: [
            {
                title: 'Taking a Photo',
                description: 'Point your phone at a flower or a person. Tap the big white button to take the photo!',
                voiceScript: 'Point your phone at whatever you want to take a picture of. Tap the big round button at the bottom. Click! You just took a photo!',
                visual: 'shutter'
            },
            {
                title: 'Video Calls',
                description: 'A video call lets you see the person you are talking to. It is like a TV that talks back to you!',
                voiceScript: 'A video call is like a regular phone call, but you can also see the other person on your screen. It is like being in the same room!',
                visual: 'video_call'
            }
        ],
        sandbox: {
            type: 'camera',
            title: 'Take a Photo & Call!',
            instruction: 'Practice using the camera and starting a call.',
            steps: [
                { target: 'camera-app', hint: 'Tap the Camera icon', successMessage: 'Camera is open!' },
                { target: 'shutter-btn', hint: 'Tap the big round button', successMessage: 'Click! You took a photo of the garden! 📸' },
                { target: 'back-btn', hint: 'Tap back', successMessage: 'Perfect!' },
                { target: 'video-app', hint: 'Tap the Video icon', successMessage: 'Video call is ready!' },
                { target: 'video-call-btn', hint: 'Tap call button', successMessage: 'Amazing! You started a video call! 🎉' }
            ]
        },
        quiz: [
            {
                question: 'How do you take a photo?',
                options: ['Tap the big round button', 'Shake your phone', 'Yell "cheese"'],
                correct: 0,
                feedback: 'Just tap the big white circle at the bottom.'
            }
        ],
        realWorldAction: {
            title: 'Try This Today!',
            description: 'Take a photo of something beautiful today — a flower or your favorite tea cup.',
            emoji: '🌸'
        },
        badge: {
            name: 'Photo Pro',
            emoji: '📷'
        }
    },

    {
        id: 4,
        day: 4,
        title: 'Digital Payments (UPI)',
        subtitle: 'Paying Safely with PhonePe/GPay',
        emoji: '💸',
        color: '#5B3ABF',
        intro: {
            greeting: 'Day 4 — let\'s talk about money!',
            message: 'Today we learn about UPI — a safe way to pay for milk or groceries without cash. It\'s very popular in India and very safe if you are careful!',
            voiceScript: 'Day 4! Today we will learn about UPI. It is a very safe way to pay for things like milk, groceries, or at a shop using your phone. You don\'t need to carry any cash!'
        },
        demo: [
            {
                title: 'What is a QR Code?',
                description: 'Look for those square patterns at shops. You "scan" them with your phone to pay the shopkeeper directly.',
                voiceScript: 'Look for the square patterns at shops. These are called QR codes. You scan them with your phone to pay the shopkeeper directly from your bank.',
                visual: 'browser_icon'
            },
            {
                title: 'Entering the Amount',
                description: 'You type the amount, check the shopkeeper\'s name (like "Ramesh General Store"), and then enter your secret PIN.',
                voiceScript: 'You type in the amount you need to pay. Always check the name of the shop on your screen. Then, you enter your secret PIN to complete the payment.',
                visual: 'search_bar'
            }
        ],
        sandbox: {
            type: 'browser',
            title: 'Practice a UPI Search!',
            instruction: 'Let\'s search for how to use UPI safely.',
            steps: [
                { target: 'browser-app', hint: 'Tap the Browser icon', successMessage: 'Browser is open!' },
                { target: 'search-bar', hint: 'Tap the search bar', successMessage: 'Now you can type!' },
                { target: 'type-weather', hint: 'Tap "UPI Safety" to search', successMessage: 'A very important question!' },
                { target: 'search-btn', hint: 'Tap Search', successMessage: 'Look at all those tips!' },
                { target: 'first-result', hint: 'Tap the first tip', successMessage: 'You are learning to use UPI safely! 🎉' }
            ]
        },
        quiz: [
            {
                question: 'Should you share your UPI PIN with anyone?',
                options: ['Yes, if they are helping', 'No, never', 'Only with the shopkeeper'],
                correct: 1,
                feedback: 'Your UPI PIN is a secret key. Never share it.'
            }
        ],
        realWorldAction: {
            title: 'Try This Today!',
            description: 'Next time you are at a shop, look at the UPI QR codes. You don\'t have to pay, just look at them!',
            emoji: '🏪'
        },
        badge: {
            name: 'Smart Payer',
            emoji: '💳'
        }
    }
    // ... adding more for Day 5-7 with similar Indian optimization
]

export default lessons

export function getLessonByDay(day) {
    return lessons.find(l => l.day === day) || null
}

export function getBadgesForDays(completedDays) {
    return lessons
        .filter(l => completedDays.includes(l.day))
        .map(l => l.badge)
}
