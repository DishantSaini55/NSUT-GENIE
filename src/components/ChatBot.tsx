<<<<<<< HEAD
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Mic } from 'lucide-react'
=======
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Sparkles, Mic } from 'lucide-react'
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
<<<<<<< HEAD
      text: "✨ Hi! I'm Campus Genie, your AI-powered campus assistant!\n\nI have comprehensive access to NSUT campus data including:\n\n📚 Academic: Library hours, Study materials, Exam schedules\n🏠 Campus Life: Hostel info, Mess timings, Current events\n🏥 Services: Medical staff, Emergency contacts, Banking\n👥 Communities: 38+ Societies, Technical & Cultural clubs\n� Directory: Complete contact numbers for all departments\n🗺️ Navigation: Campus map, Building locations\n💻 Digital Services: Campus Pulse, Study Hub features\n\n🎯 Real-time data includes:\n• Live events (August 2025 orientations)\n• Doctor schedules & availability\n• Society Instagram handles\n• Complete phone directory\n• Study resources for all subjects\n\nHow can I assist you today? Try asking:\n'What events are happening?' or 'Show me library hours'",
=======
      text: "✨ Hi! I'm Campus Genie, your AI-powered campus assistant!\n\nI have access to comprehensive NSUT campus data including:\n📚 Library hours & facilities\n🏠 Hostel information & mess timings\n📋 Exam schedules & academic info\n👨‍🏫 Faculty contacts & departments\n🗺️ Campus navigation & locations\n🎉 Events & activities\n📞 Important contact numbers\n\nHow can I assist you today?",
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)

  const handleVoiceInput = () => {
    setIsListening(!isListening)
    // Voice recognition would be implemented here
    // For now, we'll just toggle the visual state
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false)
        setInputMessage("Voice input would be processed here")
      }, 3000)
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const campusData = {
    library: {
      hours: {
        weekdays: "8:00 AM - 10:00 PM",
        weekends: "9:00 AM - 6:00 PM",
        holidays: "Closed"
      },
      location: "Main Academic Block, Ground Floor",
      facilities: ["Study halls", "Computer lab", "Reference section", "Group study rooms", "Printing services"],
<<<<<<< HEAD
      contact: "library@nsut.ac.in | 011-25000183"
=======
      contact: "library@nsut.ac.in | +91-11-2590-1000"
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    },
    hostels: {
      boys: {
        name: "Boys Hostel Complex",
        location: "Near Sports Complex, East Wing",
        capacity: "500 students",
        facilities: ["WiFi", "Mess", "Laundry", "Recreation room", "Gym"],
        messTimings: "Breakfast: 7:30-9:30 AM, Lunch: 12:30-2:30 PM, Dinner: 7:30-9:30 PM"
      },
      girls: {
        name: "Girls Hostel Complex", 
        location: "North Campus, Residential Area",
        capacity: "300 students",
        facilities: ["WiFi", "Mess", "Laundry", "Recreation room", "Medical room"],
        messTimings: "Breakfast: 7:30-9:30 AM, Lunch: 12:30-2:30 PM, Dinner: 7:30-9:30 PM"
      }
    },
    departments: [
      "Computer Science & Engineering", "Electronics & Communication", "Mechanical Engineering",
      "Civil Engineering", "Electrical Engineering", "Information Technology", "Mathematics",
      "Physics", "Chemistry", "Humanities", "Management Studies"
    ],
    facilities: [
      "Central Library", "Computer Labs", "Workshop", "Auditorium", "Sports Complex",
      "Medical Center", "Cafeteria", "ATM", "Stationary Shop", "Parking Area"
    ],
    contacts: {
<<<<<<< HEAD
      admission: "9205475102 / 9205475103 / 011-25099290",
      academic: "011-2509-9017",
      hostel: "011-25099072",
      medical: "011-25000225",
      security: "011-25000225",
      placement: "011-25099095",
      emergency: "100 / 102 / 108",
      library: "011-25000183",
      computerCentre: "011-25000180"
    },
    events: [
      "180DC - Orientation (6 Aug, 4:00 PM, Mini Audi)",
      "TDR Orientation (6 Aug, 6:30 PM, Main Audi)",
      "Nakshatra - Orientation (6 Aug, 3:30 PM, Mini Audi)",
      "FES Orientation'25 (8 Aug, 4:00 PM, Mini Audi)",
      "Enactus - Orientation (8 Aug, 4:00 PM, APJ-11)",
      "Ashwamedh - Orientation (11 Aug, 4:00 PM, Main Audi)",
      "Crescendo Open Jam (11 Aug, 4:00 PM, Music Room)",
      "Spic Macay - Orientation (12 Aug, 2:00 PM, Main Audi)",
      "Pink Wednesday (13 Aug, 4:00 PM, Between APJ and Canteen)"
    ],
    medicalServices: {
      doctors: [
        "Dr. MP Agarwal - Consultant Physician (Wed, 2-5 PM)",
        "Dr. RK Sharma - Physician & Cardiologist (Mon, 4-6 PM)",
        "Dr. PP Singh - General Physician (Mon-Fri, 9:30 AM-6 PM)",
        "Dr. SB Pathak - Homeopathic Consultant (Sat, 9:30-11:30 AM)",
        "Dr. ON Goel - Eye Surgeon (Thu, 3:30-5:30 PM)",
        "Dr. Meet Wadhwa - Gynecologist (Fri, 3-5 PM)"
      ],
      staff: [
        "Mrs. Sosamma Mathew - Staff Nurse (24/7)",
        "Mr. Sanjeev Chopra - Pharmacist (Mon-Sat, 9 AM-6 PM)"
      ],
      location: "Medical Center, Near Main Gate",
      emergency: "24/7 Emergency Services Available"
    },
    societies: {
      technical: ["GDSC", "IEEE", "DCODE", "HACKETHIX", "TDS", "CSI", "DEVCOMM"],
      cultural: ["Crescendo", "Ashwamedh", "Spic Macay", "Clitch", "Moksha"],
      management: ["180DC", "FES", "Enactus"],
      sports: ["Team Daedalus Racing (TDR)", "Sports Committee"],
      academic: ["Nakshatra", "Quiz Society", "Debate Society"]
    },
    studyResources: {
      subjects: ["Mathematics-1", "English", "Data Structures and Algorithms", "Computer Programming", "Environmental Science"],
      features: ["Study materials", "Notes", "Tutorial sheets", "Previous year questions", "Video lectures"],
      subjectDetails: {
        "Mathematics-1": {
          code: "FCMT0101",
          units: ["Hyperbolic Functions", "Successive Differentiation", "Application of Integrals", "Multiple Integrals", "Infinite Series"],
          books: ["Jaggi Mathur"]
        },
        "English": {
          code: "FCEN0101", 
          units: ["Technical Communication", "Grammar and Usage", "Technical Writing", "Presentation Skills", "Group Discussion"],
          books: ["Technical Communication by Meenakshi Raman"]
        },
        "Data Structures": {
          code: "FCCT0201",
          units: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting & Searching"],
          books: ["Data Structures using C++ by various authors"]
        },
        "Computer Programming": {
          code: "FCCT0101",
          units: ["Programming Fundamentals", "C++ Basics", "Object Oriented Programming", "File Handling"],
          books: ["C++ Programming books"]
        }
      }
    },
    phoneBook: {
      admissions: {
        btech: "9205475102 / 9205475103 / 011-25099290",
        mtech: "9205475084 / 9205475085",
        phd: "9205475048"
      },
      banks: {
        sbi: "011-25099079 / 011-28525883",
        customerCare: "1800-425-3800"
      },
      services: {
        library: "011-25000183",
        computerCentre: "011-25000180",
        security: "011-25000225",
        placement: "011-25099095"
      }
    },
    websiteFeatures: {
      main: ["Event Board", "Medical Services", "Faculty Directory", "Hostel Information", "PhoneBook", "Societies & Clubs", "CR Contacts", "Timetable Manager", "Campus Map", "ChatBot"],
      campusPulse: ["Lost & Found System", "Scholarship Discovery", "Smart Canteen Management", "QR-based Ordering", "Email Notifications"],
      studyHub: ["Subject Materials", "GYANSUTRA 2.0 Content", "DSA Section", "Previous Year Papers", "Tutorial Solutions", "Video Lectures"]
    },
    quickAccess: {
      emergency: "100 / 102 / 108",
      campusSecurity: "011-25000225",
      medicalEmergency: "24/7 Available at Medical Center",
      admissionHelpline: "9205475102",
      academicOffice: "011-2509-9017"
    }
=======
      admission: "+91-11-2590-1010",
      academic: "+91-11-2590-1020", 
      hostel: "+91-11-2590-1030",
      medical: "+91-11-2590-1040",
      security: "+91-11-2590-1050"
    },
    events: [
      "Annual Tech Fest - Moksha (October)",
      "Cultural Fest - Zealicon (March)", 
      "Sports Meet (November)",
      "Industry Connect Sessions (Monthly)",
      "Research Symposium (February)"
    ]
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
  }

  const getBotResponse = (message: string) => {
    const lowerMessage = message.toLowerCase()
    
    // Library related queries
    if (lowerMessage.includes('library')) {
      if (lowerMessage.includes('hours') || lowerMessage.includes('time')) {
<<<<<<< HEAD
        return `📚 Library Hours:\n• Weekdays: ${campusData.library.hours.weekdays}\n• Weekends: ${campusData.library.hours.weekends}\n• Holidays: ${campusData.library.hours.holidays}\n\n📍 Location: ${campusData.library.location}\n📞 Contact: ${campusData.library.contact}`
      } else if (lowerMessage.includes('contact')) {
        return `📞 Library Contact: ${campusData.library.contact}\n📍 Location: ${campusData.library.location}`
      } else if (lowerMessage.includes('facilities')) {
        return `🏛️ Library Facilities:\n${campusData.library.facilities.map(f => `• ${f}`).join('\n')}\n\n📞 Need help? Call: ${campusData.contacts.library}`
      }
      return `📚 Central Library Information:\n• Location: ${campusData.library.location}\n• Hours: ${campusData.library.hours.weekdays} (Weekdays)\n• Contact: ${campusData.library.contact}\n• Facilities: Study halls, Computer lab, Reference section\n\nWhat specific information do you need about the library?`
=======
        return `📚 Library Hours:\n• Weekdays: ${campusData.library.hours.weekdays}\n• Weekends: ${campusData.library.hours.weekends}\n• Holidays: ${campusData.library.hours.holidays}\n\nLocation: ${campusData.library.location}`
      } else if (lowerMessage.includes('contact')) {
        return `📞 Library Contact: ${campusData.library.contact}\nLocation: ${campusData.library.location}`
      } else if (lowerMessage.includes('facilities')) {
        return `🏛️ Library Facilities:\n${campusData.library.facilities.map(f => `• ${f}`).join('\n')}\n\nNeed directions to any specific section?`
      }
      return `📚 Central Library Information:\n• Location: ${campusData.library.location}\n• Hours: ${campusData.library.hours.weekdays} (Weekdays)\n• Facilities: Study halls, Computer lab, Reference section\n\nWhat specific information do you need about the library?`
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    }
    
    // Hostel related queries
    else if (lowerMessage.includes('hostel')) {
      if (lowerMessage.includes('boys') || lowerMessage.includes('boy')) {
<<<<<<< HEAD
        return `🏠 Boys Hostel Information:\n• Location: ${campusData.hostels.boys.location}\n• Capacity: ${campusData.hostels.boys.capacity}\n• Facilities: ${campusData.hostels.boys.facilities.join(', ')}\n• Mess Timings: ${campusData.hostels.boys.messTimings}\n\n📞 Hostel Office: ${campusData.contacts.hostel}`
      } else if (lowerMessage.includes('girls') || lowerMessage.includes('girl')) {
        return `🏠 Girls Hostel Information:\n• Location: ${campusData.hostels.girls.location}\n• Capacity: ${campusData.hostels.girls.capacity}\n• Facilities: ${campusData.hostels.girls.facilities.join(', ')}\n• Mess Timings: ${campusData.hostels.girls.messTimings}\n\n📞 Hostel Office: ${campusData.contacts.hostel}`
      } else if (lowerMessage.includes('mess') || lowerMessage.includes('food')) {
        return `🍽️ Mess Timings for both hostels:\n• Breakfast: 7:30-9:30 AM\n• Lunch: 12:30-2:30 PM\n• Dinner: 7:30-9:30 PM\n\n📞 Dean Student Welfare: ${campusData.contacts.hostel}\n\nWhich hostel are you asking about specifically?`
      }
      return `🏠 Hostel Information:\n• Boys Hostel: ${campusData.hostels.boys.location}\n• Girls Hostel: ${campusData.hostels.girls.location}\n\n📞 Hostel Office: ${campusData.contacts.hostel}\n\nWould you like specific details about either hostel?`
    }
    
    // Medical services queries
    else if (lowerMessage.includes('medical') || lowerMessage.includes('health') || lowerMessage.includes('doctor')) {
      if (lowerMessage.includes('doctor') || lowerMessage.includes('appointment')) {
        return `👨‍⚕️ Available Doctors:\n${campusData.medicalServices.doctors.map(d => `• ${d}`).join('\n')}\n\n👩‍⚕️ Medical Staff:\n${campusData.medicalServices.staff.map(s => `• ${s}`).join('\n')}\n\n📍 Location: ${campusData.medicalServices.location}\n🚨 Emergency: ${campusData.contacts.emergency}`
      } else if (lowerMessage.includes('emergency')) {
        return `🚨 Emergency Contacts:\n• Police: 100\n• Ambulance: 102\n• Emergency Response: 108\n• Campus Security: ${campusData.contacts.security}\n\n🏥 Medical Center: ${campusData.medicalServices.location}\n${campusData.medicalServices.emergency}`
      }
      return `🏥 Medical Services:\n• Location: ${campusData.medicalServices.location}\n• Emergency Contact: ${campusData.contacts.emergency}\n• ${campusData.medicalServices.emergency}\n\n👨‍⚕️ Available Doctors: ${campusData.medicalServices.doctors.length} specialists\n👩‍⚕️ Staff: 24/7 nursing support\n\nType 'doctors' to see full medical staff list.`
    }
    
    // Events queries
    else if (lowerMessage.includes('event') || lowerMessage.includes('fest') || lowerMessage.includes('festival') || lowerMessage.includes('orientation')) {
      return `🎉 Current Events (August 2025):\n${campusData.events.slice(0, 6).map(e => `• ${e}`).join('\n')}\n\n...and ${campusData.events.length - 6} more events!\n\n📅 Visit Event Board for complete details and schedules.\nWant details about any specific event?`
    }
    
    // Society queries
    else if (lowerMessage.includes('society') || lowerMessage.includes('societies') || lowerMessage.includes('club')) {
      if (lowerMessage.includes('technical') || lowerMessage.includes('tech')) {
        return `💻 Technical Societies:\n${campusData.societies.technical.map(s => `• ${s}`).join('\n')}\n\nThese societies focus on programming, technology innovation, and technical skills development. Want details about any specific technical society?`
      } else if (lowerMessage.includes('cultural')) {
        return `🎭 Cultural Societies:\n${campusData.societies.cultural.map(s => `• ${s}`).join('\n')}\n\nThese societies focus on music, drama, dance, and cultural activities. Want to know more about any specific cultural society?`
      }
      return `🏛️ NSUT Societies & Clubs:\n\n💻 Technical: ${campusData.societies.technical.slice(0, 4).join(', ')}\n🎭 Cultural: ${campusData.societies.cultural.slice(0, 4).join(', ')}\n💼 Management: ${campusData.societies.management.join(', ')}\n⚽ Sports: ${campusData.societies.sports.join(', ')}\n📚 Academic: ${campusData.societies.academic.join(', ')}\n\nType 'technical societies' or 'cultural societies' for detailed info!`
    }
    
    // Study resources queries
    else if (lowerMessage.includes('study') || lowerMessage.includes('notes') || lowerMessage.includes('material') || lowerMessage.includes('subject') || lowerMessage.includes('studye')) {
      if (lowerMessage.includes('math') || lowerMessage.includes('mathematics')) {
        return `📐 Mathematics-1 (FCMT0101):\n• Units: Hyperbolic Functions, Successive Differentiation, Application of Integrals, Multiple Integrals, Infinite Series\n• Books: Jaggi Mathur\n• Resources: Notes, Tutorial sheets, Previous year papers\n\n🎯 Study Hub has complete materials for all subjects!\nAccess: Menu → Study Hub`
      } else if (lowerMessage.includes('programming') || lowerMessage.includes('dsa')) {
        return `💻 Programming & DSA Resources:\n• Data Structures and Algorithms (FCCT0201)\n• Computer Programming (FCCT0101)\n• Complete notes and coding examples\n• Tutorial solutions and practice problems\n\n🚀 Special DSA section available in Study Hub!\nAccess: Menu → Study Hub → DSA Section`
      } else if (lowerMessage.includes('english')) {
        return `📝 English (FCEN0101):\n• Units: Technical Communication, Grammar, Technical Writing, Presentation Skills\n• Books: Technical Communication by Meenakshi Raman\n• Resources: Notes, Tutorial sheets, Previous year papers\n\n📚 Available in Study Hub with complete materials!`
      } else if (lowerMessage.includes('environmental') || lowerMessage.includes('environment')) {
        return `🌱 Environmental Science (FCES0101):\n• Complete course materials available\n• Covers environmental studies and sustainability\n• Notes, assignments, and exam materials\n\n🎯 Access all materials: Menu → Study Hub`
      }
      return `📚 Study Hub Features:\n• Subject Materials: ${campusData.studyResources.subjects.join(', ')}\n• Resources: ${campusData.studyResources.features.join(', ')}\n\n📖 Covers all NSUT curriculum with:\n• GYANSUTRA 2.0 based content\n• Previous year questions\n• Video lectures\n• Tutorial solutions\n\n🎯 Access: Menu → Study Hub\n\nWhich specific subject are you looking for?`
    }
    
    // Exam and schedule queries
    else if (lowerMessage.includes('exam') || lowerMessage.includes('schedule') || lowerMessage.includes('timetable')) {
      return `📋 Academic Information:\n• Exam schedules: Released 2 weeks before exam period\n• Mid-sem: Usually March & October\n• End-sem: Usually May & December\n• Check student portal for latest updates\n\n⏰ Timetable Manager:\n• Create personal schedule\n• Manage deadlines\n• Export to PDF/CSV\n\n🎯 Access: Menu → Timetable Manager\nWhich semester or subject schedule do you need?`
=======
        return `🏠 Boys Hostel Information:\n• Location: ${campusData.hostels.boys.location}\n• Capacity: ${campusData.hostels.boys.capacity}\n• Facilities: ${campusData.hostels.boys.facilities.join(', ')}\n• Mess Timings: ${campusData.hostels.boys.messTimings}`
      } else if (lowerMessage.includes('girls') || lowerMessage.includes('girl')) {
        return `🏠 Girls Hostel Information:\n• Location: ${campusData.hostels.girls.location}\n• Capacity: ${campusData.hostels.girls.capacity}\n• Facilities: ${campusData.hostels.girls.facilities.join(', ')}\n• Mess Timings: ${campusData.hostels.girls.messTimings}`
      } else if (lowerMessage.includes('mess') || lowerMessage.includes('food')) {
        return `🍽️ Mess Timings for both hostels:\n• Breakfast: 7:30-9:30 AM\n• Lunch: 12:30-2:30 PM\n• Dinner: 7:30-9:30 PM\n\nWhich hostel are you asking about specifically?`
      }
      return `🏠 Hostel Information:\n• Boys Hostel: ${campusData.hostels.boys.location}\n• Girls Hostel: ${campusData.hostels.girls.location}\n\nWould you like specific details about either hostel?`
    }
    
    // Exam and schedule queries
    else if (lowerMessage.includes('exam') || lowerMessage.includes('schedule')) {
      return `📋 Exam Information:\n• Exam schedules are released 2 weeks before exam period\n• Check student portal for latest updates\n• Mid-sem exams: Usually in March & October\n• End-sem exams: Usually in May & December\n\nWhich semester or subject schedule do you need?`
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    }
    
    // Faculty and department queries
    else if (lowerMessage.includes('faculty') || lowerMessage.includes('professor') || lowerMessage.includes('department')) {
<<<<<<< HEAD
      return `👨‍🏫 NSUT Departments:\n${campusData.departments.slice(0, 8).map(d => `• ${d}`).join('\n')}\n...and more!\n\n📞 Academic Office: ${campusData.contacts.academic}\n\n🎯 Complete Faculty Directory available with:\n• Contact details\n• Office hours\n• Specializations\n\nAccess: Menu → Faculty Directory\nWhich department are you looking for?`
    }
    
    // Location and map queries
    else if (lowerMessage.includes('map') || lowerMessage.includes('location') || lowerMessage.includes('direction') || lowerMessage.includes('campus')) {
      return `🗺️ Campus Navigation:\n• Interactive campus map available\n• Key locations: Library, Hostels, Departments, Sports Complex\n• Campus area: 40 acres with modern infrastructure\n\n📍 Major Buildings:\n• Academic Block\n• Administrative Block\n• Hostel Complex\n• Medical Center\n• Sports Complex\n\n🎯 Access: Menu → Campus Map\nWhich specific building are you looking for?`
=======
      return `👨‍🏫 Departments at NSUT:\n${campusData.departments.slice(0, 6).map(d => `• ${d}`).join('\n')}\n\nWhich department's faculty are you looking for? I can provide contact details and office hours.`
    }
    
    // Location and map queries
    else if (lowerMessage.includes('map') || lowerMessage.includes('location') || lowerMessage.includes('direction')) {
      return `🗺️ Campus Navigation:\n• Use our interactive campus map for detailed directions\n• Key locations: Library, Hostels, Departments, Sports Complex\n• Campus area: 40 acres with modern infrastructure\n\nWhich specific building or location are you looking for?`
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    }
    
    // Facilities queries
    else if (lowerMessage.includes('facilities') || lowerMessage.includes('amenities')) {
<<<<<<< HEAD
      return `🏢 Campus Facilities:\n${campusData.facilities.map(f => `• ${f}`).join('\n')}\n\n🏦 Banking: SBI & Andhra Bank on campus\n🚗 Transportation: Bus services available\n📱 WiFi: Available throughout campus\n\nNeed details about any specific facility?`
    }
    
    // Contact and phone queries
    else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('number')) {
      if (lowerMessage.includes('admission')) {
        return `📞 Admission Contacts:\n• B.Tech: ${campusData.phoneBook.admissions.btech}\n• M.Tech: ${campusData.phoneBook.admissions.mtech}\n• Ph.D: ${campusData.phoneBook.admissions.phd}\n\n📧 Email: admissions@nsut.ac.in\n⏰ Hours: 10:00 AM - 5:00 PM (Mon-Fri)`
      } else if (lowerMessage.includes('emergency')) {
        return `🚨 Emergency Contacts:\n• Police: 100\n• Ambulance: 102\n• Emergency Response: 108\n• Campus Security: ${campusData.contacts.security}\n\n🏥 Medical Emergency: Available 24/7\n🚔 Delhi Police Dwarka: 011-28032100`
      }
      return `📞 Important Contacts:\n• Admission: ${campusData.contacts.admission}\n• Academic: ${campusData.contacts.academic}\n• Library: ${campusData.contacts.library}\n• Medical: ${campusData.contacts.medical}\n• Security: ${campusData.contacts.security}\n• Placement: ${campusData.contacts.placement}\n\n🎯 Complete PhoneBook: Menu → PhoneBook\nWhich department do you need to contact?`
    }
    
    // Placement queries
    else if (lowerMessage.includes('placement') || lowerMessage.includes('job') || lowerMessage.includes('internship') || lowerMessage.includes('career')) {
      return `💼 Training & Placement Cell:\n• Phone: ${campusData.contacts.placement}\n• Email: placement@nsut.ac.in\n• Office: Placement Block\n• Hours: 9:00 AM - 6:00 PM (Mon-Fri)\n\n🎯 Services:\n• Career guidance\n• Placement assistance\n• Industry interface\n• Internship coordination\n\nNeed specific placement information?`
=======
      return `🏢 Campus Facilities:\n${campusData.facilities.map(f => `• ${f}`).join('\n')}\n\nNeed more details about any specific facility?`
    }
    
    // Contact information
    else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('number')) {
      return `📞 Important Contacts:\n• Admission Office: ${campusData.contacts.admission}\n• Academic Office: ${campusData.contacts.academic}\n• Hostel Office: ${campusData.contacts.hostel}\n• Medical Center: ${campusData.contacts.medical}\n• Security: ${campusData.contacts.security}\n\nWhich department do you need to contact?`
    }
    
    // Events queries
    else if (lowerMessage.includes('event') || lowerMessage.includes('fest') || lowerMessage.includes('festival')) {
      return `🎉 Upcoming Events:\n${campusData.events.map(e => `• ${e}`).join('\n')}\n\nWant details about any specific event?`
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    }
    
    // Sports queries
    else if (lowerMessage.includes('sports') || lowerMessage.includes('gym') || lowerMessage.includes('games')) {
<<<<<<< HEAD
      return `⚽ Sports Complex:\n• Location: East Wing Campus\n• Facilities: Indoor & Outdoor courts\n• Gym: Modern equipment available\n• Sports: Cricket, Football, Basketball, Tennis, Badminton\n• Timings: 6:00 AM - 9:00 PM\n\n🏆 Sports Teams:\n• Team Daedalus Racing (ATV)\n• Various sports committees\n\nWhich sport are you interested in?`
    }
    
    // Canteen and food queries
    else if (lowerMessage.includes('canteen') || lowerMessage.includes('food') || lowerMessage.includes('campus pulse')) {
      return `🍽️ Campus Dining:\n• Main Canteen: Multiple food options\n• Campus Pulse: Smart ordering system\n• Mess: Available in hostels\n\n🚀 Campus Pulse Features:\n• Lost & Found system\n• Scholarship discovery\n• Smart canteen management\n• QR-based ordering\n\n🎯 Access: Menu → Campus Pulse\nNeed canteen timings or menu information?`
=======
      return `⚽ Sports Complex:\n• Location: East Wing Campus\n• Facilities: Indoor & Outdoor courts\n• Gym: Modern equipment available\n• Sports: Cricket, Football, Basketball, Tennis, Badminton\n• Timings: 6:00 AM - 9:00 PM\n\nWhich sport are you interested in?`
    }
    
    // Medical queries
    else if (lowerMessage.includes('medical') || lowerMessage.includes('health') || lowerMessage.includes('doctor')) {
      return `🏥 Medical Center:\n• Location: Near Main Gate\n• Timings: 8:00 AM - 8:00 PM\n• Emergency: 24/7 available\n• Contact: ${campusData.contacts.medical}\n• Services: First aid, basic treatment, health checkups\n\nNeed emergency assistance?`
    }
    
    // Admission queries
    else if (lowerMessage.includes('admission') || lowerMessage.includes('fees') || lowerMessage.includes('course')) {
      return `🎓 Admission Information:\n• Contact: ${campusData.contacts.admission}\n• Courses: Engineering, Management, Sciences\n• Admission through JEE Main, GATE, CAT\n• Website: nsut.ac.in for detailed information\n\nWhich course are you interested in?`
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    }
    
    // Greeting responses
    else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
<<<<<<< HEAD
      return `👋 Hello! I'm your Campus Genie! I have access to comprehensive NSUT data:\n\n🔥 Popular Queries:\n• Library hours & facilities\n• Hostel information & mess timings\n• Current events & orientations\n• Medical services & doctors\n• Society information\n• Study materials & notes\n• Contact numbers\n• Campus map & directions\n\nWhat would you like to know about NSUT?`
    }
    
    // Specific feature queries
    else if (lowerMessage.includes('campus pulse')) {
      return `🚀 Campus Pulse - Student Engagement Platform:\n\n✨ Features:\n• Lost & Found system with image upload\n• Scholarship Discovery with AI matching\n• Smart Canteen Management\n• QR-based ordering\n• Real-time notifications\n\n🎯 Access: Menu → Campus Pulse\nThis is your complete student life management platform!`
    }
    
    else if (lowerMessage.includes('study hub')) {
      return `📚 Study Hub - Your Academic Genie:\n\n📖 Resources:\n• Complete NSUT curriculum materials\n• Subject-wise organized content\n• Tutorial sheets & solutions\n• Previous year questions\n• Video lectures\n• DSA special section\n\n🎯 Based on GYANSUTRA 2.0\n📱 Access: Menu → Study Hub\nWhich subject are you looking for?`
    }
    
    // Campus facilities and infrastructure
    else if (lowerMessage.includes('facilities') || lowerMessage.includes('campus') || lowerMessage.includes('infrastructure')) {
      return `🏢 NSUT Campus Facilities:\n\n🎯 Academic:\n• ${campusData.facilities.slice(0, 4).join('\n• ')}\n\n🏠 Residential:\n• Boys Hostel (500 capacity) - ${campusData.hostels.boys.location}\n• Girls Hostel (300 capacity) - ${campusData.hostels.girls.location}\n\n🎪 Recreation:\n• ${campusData.facilities.slice(4, 7).join('\n• ')}\n\n🛍️ Services:\n• ${campusData.facilities.slice(7).join('\n• ')}\n\n📍 All located within the main campus!\nWhat specific facility would you like to know about?`
    }
    
    // Department and academic information
    else if (lowerMessage.includes('department') || lowerMessage.includes('branch') || lowerMessage.includes('course') || lowerMessage.includes('engineering')) {
      return `🎓 NSUT Departments:\n\n💻 Engineering:\n• ${campusData.departments.slice(0, 6).join('\n• ')}\n\n🔬 Science:\n• ${campusData.departments.slice(6, 9).join('\n• ')}\n\n📚 Others:\n• ${campusData.departments.slice(9).join('\n• ')}\n\n📞 Academic Office: ${campusData.contacts.academic}\n\nWhich department are you interested in?`
    }
    
    // Admission and entrance related
    else if (lowerMessage.includes('admission') || lowerMessage.includes('entrance') || lowerMessage.includes('eligibility') || lowerMessage.includes('apply')) {
      return `🎓 NSUT Admissions:\n\n📞 Contact Numbers:\n• B.Tech: ${campusData.phoneBook.admissions.btech}\n• M.Tech: ${campusData.phoneBook.admissions.mtech}\n• Ph.D: ${campusData.phoneBook.admissions.phd}\n\n📧 Email: admission@nsut.ac.in\n\n📅 Important Info:\n• JEE Main for B.Tech\n• GATE for M.Tech\n• Entrance test for Ph.D\n\n🕐 Office Hours: 9:30 AM - 5:30 PM (Mon-Fri)\n\nNeed specific admission details?`
    }
    
    // Security and safety
    else if (lowerMessage.includes('security') || lowerMessage.includes('safety') || lowerMessage.includes('guard') || lowerMessage.includes('police')) {
      return `🔒 Campus Security & Safety:\n\n🚨 Emergency Numbers:\n• Police: 100\n• Medical Emergency: 102\n• Fire: 101\n• General Emergency: 108\n\n🏫 Campus Security:\n• Main Gate: ${campusData.contacts.security}\n• 24/7 Security Coverage\n• CCTV Monitoring\n• Regular Patrolling\n\n⚡ Quick Access:\n• Campus Security: ${campusData.quickAccess.campusSecurity}\n• Medical Emergency: Available at Medical Center 24/7\n\nFeel safe? We've got you covered!`
    }
    
    // Banking and financial services
    else if (lowerMessage.includes('bank') || lowerMessage.includes('atm') || lowerMessage.includes('money') || lowerMessage.includes('financial')) {
      return `🏦 Banking Services on Campus:\n\n💳 SBI Branch:\n• Phone: ${campusData.phoneBook.banks.sbi}\n• Customer Care: ${campusData.phoneBook.banks.customerCare}\n• Location: Near Main Academic Block\n• Timings: 10:00 AM - 4:00 PM (Mon-Fri)\n\n🏧 ATM Services:\n• SBI ATM available 24/7\n• Located near canteen area\n\n💰 Services Available:\n• Account opening for students\n• Educational loans\n• Regular banking services\n• Online banking\n\nNeed banking assistance?`
    }
    
    // Research and projects
    else if (lowerMessage.includes('research') || lowerMessage.includes('project') || lowerMessage.includes('lab') || lowerMessage.includes('innovation')) {
      return `🔬 Research & Innovation at NSUT:\n\n🏭 Research Labs:\n• Computer Vision Lab\n• Robotics Lab\n• IoT Research Center\n• AI/ML Lab\n• Electronics Lab\n• Mechanical Workshop\n\n📊 Research Areas:\n• Artificial Intelligence\n• Machine Learning\n• IoT & Embedded Systems\n• Renewable Energy\n• Structural Engineering\n• Data Science\n\n🎯 Student Projects:\n• Final Year Projects\n• Summer Internships\n• Research Internships\n• Industry Collaborations\n\n📞 Research Office: ${campusData.contacts.academic}\nInterested in research opportunities?`
    }
    
    // Placement and career services
    else if (lowerMessage.includes('placement') || lowerMessage.includes('career') || lowerMessage.includes('job') || lowerMessage.includes('company') || lowerMessage.includes('interview')) {
      return `💼 Placement & Career Services:\n\n📞 Placement Office: ${campusData.contacts.placement}\n📧 Email: placement@nsut.ac.in\n\n🏢 Top Recruiters:\n• Microsoft, Google, Amazon\n• TCS, Infosys, Wipro\n• Accenture, Deloitte\n• Samsung, Intel\n• L&T, BHEL\n\n📈 Placement Stats:\n• High placement rates\n• Competitive packages\n• Multiple offers per student\n• Industry-ready training\n\n🎯 Career Services:\n• Resume building\n• Interview preparation\n• Soft skills training\n• Industry interactions\n\nReady for your dream job?`
    }
    
    // IT services and computer facilities
    else if (lowerMessage.includes('computer') || lowerMessage.includes('wifi') || lowerMessage.includes('internet') || lowerMessage.includes('software')) {
      return `💻 IT Services & Computer Facilities:\n\n🖥️ Computer Labs:\n• Latest hardware configuration\n• Licensed software suite\n• High-speed internet\n• 24/7 availability during exams\n\n📞 Computer Centre: ${campusData.contacts.computerCentre}\n\n📶 WiFi Services:\n• Campus-wide coverage\n• High-speed internet\n• Student login credentials\n• Faculty dedicated network\n\n🛠️ Software Available:\n• Programming environments\n• Design software\n• Simulation tools\n• Microsoft Office Suite\n\n💡 IT Support:\n• Technical assistance\n• Account management\n• Network troubleshooting\n\nNeed IT help?`
    }
    
    // Transportation and commute
    else if (lowerMessage.includes('transport') || lowerMessage.includes('bus') || lowerMessage.includes('metro') || lowerMessage.includes('commute') || lowerMessage.includes('travel')) {
      return `🚌 Transportation & Commute:\n\n🚇 Nearest Metro:\n• Dwarka Sector 8 (Blue Line)\n• Distance: 3 km from campus\n• Auto/bus connectivity available\n\n🚌 Bus Services:\n• DTC buses to major locations\n• Private shuttle services\n• University bus (limited routes)\n\n🚗 Campus Access:\n• Main Gate entry for vehicles\n• Visitor parking available\n• Two-wheeler parking\n• Car parking slots\n\n📍 Address:\n• NSUT West Campus\n• Sector 3, Dwarka\n• New Delhi - 110078\n\n🗺️ Use Campus Map for internal navigation!\nNeed directions?`
    }
    
    // Help and guidance
    else if (lowerMessage.includes('help') || lowerMessage.includes('guide') || lowerMessage.includes('how') || lowerMessage.includes('what can you do')) {
      return `🤖 I can help you with:\n\n📚 Academic: Library, Study materials, Exam schedules\n🏠 Campus Life: Hostels, Mess timings, Events\n🏥 Services: Medical, Security, Banking\n👥 Communities: Societies, Clubs, Student groups\n📞 Contacts: All department numbers\n🗺️ Navigation: Campus map, Directions\n💻 Digital: Campus Pulse, Study Hub\n\n🎯 Website Features:\n• Main Platform: ${campusData.websiteFeatures.main.slice(0, 6).join(', ')}\n• Campus Pulse: ${campusData.websiteFeatures.campusPulse.slice(0, 3).join(', ')}\n• Study Hub: ${campusData.websiteFeatures.studyHub.slice(0, 3).join(', ')}\n\n💡 Quick Tips:\n• Try: "library hours", "upcoming events"\n• Ask: "medical services", "technical societies"\n• Search: "contact placement", "hostel information"\n\nWhat specific help do you need?`
    }
    
    // Features and capabilities
    else if (lowerMessage.includes('feature') || lowerMessage.includes('what do you have') || lowerMessage.includes('capabilities')) {
      return `🚀 NSUT Campus Genie Features:\n\n🎯 Main Platform:\n${campusData.websiteFeatures.main.map(f => `• ${f}`).join('\n')}\n\n💫 Campus Pulse:\n${campusData.websiteFeatures.campusPulse.map(f => `• ${f}`).join('\n')}\n\n📚 Study Hub:\n${campusData.websiteFeatures.studyHub.map(f => `• ${f}`).join('\n')}\n\n🎪 All accessible through the main menu!\nWhat feature would you like to explore?`
    }
    
    // Quick access information
    else if (lowerMessage.includes('quick') || lowerMessage.includes('urgent') || lowerMessage.includes('immediate')) {
      return `⚡ Quick Access Numbers:\n\n🚨 Emergency:\n• Police: 100\n• Ambulance: 102\n• Emergency Response: 108\n• Campus Security: ${campusData.quickAccess.campusSecurity}\n\n🏥 Medical Emergency:\n• ${campusData.quickAccess.medicalEmergency}\n\n📞 Important Helplines:\n• Admission: ${campusData.quickAccess.admissionHelpline}\n• Academic Office: ${campusData.quickAccess.academicOffice}\n\nNeed specific department contact?`
    }
    
    // Default response with smart suggestions
    else {
      const suggestions = [
        'Library hours', 'Upcoming events', 'Medical services', 
        'Technical societies', 'Study materials', 'Hostel information',
        'Campus map', 'Contact numbers', 'Exam schedule'
      ]
      return `🤖 I'm here to help with campus information! Here are some popular queries:\n\n${suggestions.map(s => `🔹 ${s}`).join('\n')}\n\n💡 You can also ask about:\n• Specific departments or faculty\n• Society details and events\n• Emergency contacts\n• Study resources for any subject\n• Campus facilities and services\n\nTry asking: "What events are happening?" or "Show me technical societies"`
=======
      return `👋 Hello! I'm your Campus Genie! I can help you with:\n• Library hours & facilities\n• Hostel information\n• Exam schedules\n• Faculty contacts\n• Campus directions\n• Events & activities\n\nWhat would you like to know about NSUT?`
    }
    
    // Default response with suggestions
    else {
      const suggestions = ['Library hours', 'Hostel info', 'Exam schedule', 'Faculty contacts', 'Campus map', 'Events', 'Sports facilities']
      return `🤖 I'm here to help with campus information! Try asking about:\n${suggestions.map(s => `• ${s}`).join('\n')}\n\nOr ask me anything specific about NSUT campus!`
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    }
  }

  return (
    <>
      {/* Chat Button with ASK GENIE style similar to ASK EVA - Increased Size */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className={`flex flex-col items-center transition-all duration-300 ${
            isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {/* Circular blue background with genie */}
          <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-xl relative overflow-hidden">
            {/* Add light blue inner ring */}
            <div className="absolute inset-0 border-[4px] border-blue-300/30 rounded-full"></div>
            
            {/* Add decorative dots/arrows like in the example */}
            <div className="absolute w-1.5 h-1.5 bg-white rounded-full top-4 left-4"></div>
            <div className="absolute w-1.5 h-1.5 bg-white rounded-full bottom-4 right-4"></div>
            <div className="absolute w-9 h-[1.5px] bg-blue-300/70 rotate-45 top-4 right-4"></div>
            <div className="absolute w-9 h-[1.5px] bg-blue-300/70 -rotate-45 bottom-4 right-4"></div>
            
            <img 
              src="/genie-svgrepo-com.svg" 
              alt="Genie Chat" 
              className="w-16 h-16 drop-shadow-xl relative z-10" 
            />
          </div>
          
          {/* ASK GENIE text label */}
          <div className="bg-blue-800 text-white text-sm font-bold py-1.5 px-5 rounded tracking-wide shadow-md mt-2">
            ASK GENIE
          </div>
        </motion.button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 z-50 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-genie-500 to-magic-500 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <img 
                    src="/genie-svgrepo-com.svg" 
                    alt="Genie Chat" 
                    className="w-6 h-6 text-white" 
                  />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Campus Genie</h3>
                  <p className="text-white/80 text-sm">Always here to help</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.sender === 'user'
<<<<<<< HEAD
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-black border border-gray-300 shadow-sm'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line font-medium text-inherit">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-700'
=======
                        ? 'bg-genie-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Quick Action Buttons (show after welcome message) */}
              {messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-2 px-2"
                >
<<<<<<< HEAD
                  {['Current Events', 'Medical Services', 'Technical Societies', 'Library Hours', 'Study Materials'].map((action) => (
=======
                  {['Library Hours', 'Hostel Info', 'Exam Schedule', 'Campus Map', 'Contact Info'].map((action) => (
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
                    <motion.button
                      key={action}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setInputMessage(action)
                        setTimeout(() => handleSendMessage(), 100)
                      }}
                      className="px-3 py-1 bg-genie-50 text-genie-600 rounded-full text-xs hover:bg-genie-100 transition-colors border border-genie-200"
                    >
                      {action}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-100 p-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-genie-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-genie-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-genie-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={isListening ? "Listening..." : "Ask me anything about NSUT..."}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-500 focus:border-transparent outline-none"
                  disabled={isListening}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleVoiceInput}
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    isListening 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isListening}
                  className="p-2 bg-genie-500 text-white rounded-xl hover:bg-genie-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              
              {/* Quick suggestions when input is empty */}
              {inputMessage === '' && !isListening && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <div className="text-xs text-gray-500 w-full mb-1">Quick search:</div>
<<<<<<< HEAD
                  {['Current events', 'Doctor schedules', 'Society info', 'Emergency contacts'].map((suggestion) => (
=======
                  {['Library hours', 'Mess timings', 'Faculty contacts', 'Campus map'].map((suggestion) => (
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
                    <motion.button
                      key={suggestion}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setInputMessage(suggestion)}
                      className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs hover:bg-gray-200 transition-colors"
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ChatBot