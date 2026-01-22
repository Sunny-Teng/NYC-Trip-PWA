// Trip Data - Edit this file to customize your trip
const TRIP_DATA = {
  // Flight Information
  flights: [
    {
      id: 'outbound',
      airline: 'EVA Air',
      flightNumber: 'BR 32',
      departure: {
        code: 'TPE',
        city: 'Taipei',
        time: '01:45 AM',
        date: 'Jan 30, 2026'
      },
      arrival: {
        code: 'JFK',
        city: 'New York',
        time: '06:40 AM',
        date: 'Jan 30, 2026'
      },
      checkinUrl: 'https://www.evaair.com/en-us/managing-your-trip/check-in/'
    },
    {
      id: 'return',
      airline: 'EVA Air',
      flightNumber: 'BR 31',
      departure: {
        code: 'JFK',
        city: 'New York',
        time: '01:10 AM',
        date: 'Feb 10, 2026'
      },
      arrival: {
        code: 'TPE',
        city: 'Taipei',
        time: '05:10 AM +1',
        date: 'Feb 11, 2026'
      },
      checkinUrl: 'https://www.evaair.com/en-us/managing-your-trip/check-in/'
    }
  ],

  // Hotel Information
  hotel: {
    name: 'The Jane Hotel',
    address: '113 Jane St, New York, NY 10014',
    checkIn: 'Jan 30, 2026',
    checkOut: 'Feb 9, 2026',
    confirmationNumber: 'TPE-NYC-2026',
    phone: '+1 (212) 924-6700',
    notes: 'Check-in: 3PM, Check-out: 11AM. Near High Line & Chelsea Market',
    mapUrl: 'https://maps.google.com/?q=113+Jane+St+New+York+NY+10014'
  },

  // Itinerary - organized by day
  itinerary: [
    {
      day: 1,
      date: 'Jan 30',
      title: 'Day 1 - Arrival & West Village',
      items: [
        {
          id: 'd1-1',
          name: 'Arrive at JFK',
          address: 'JFK Airport, Queens',
          time: '6:40 AM',
          mapUrl: 'https://maps.google.com/?q=JFK+Airport+New+York',
          visited: false
        },
        {
          id: 'd1-2',
          name: 'Check into The Jane Hotel',
          address: '113 Jane St, NY 10014',
          time: '3:00 PM',
          mapUrl: 'https://maps.google.com/?q=113+Jane+St+New+York',
          visited: false
        },
        {
          id: 'd1-3',
          name: 'Walk the High Line',
          address: 'Gansevoort St entrance',
          time: '4:00 PM',
          mapUrl: 'https://maps.google.com/?q=High+Line+Gansevoort+New+York',
          visited: false
        },
        {
          id: 'd1-4',
          name: 'Chelsea Market',
          address: '75 9th Ave, NY 10011',
          time: '6:00 PM',
          mapUrl: 'https://maps.google.com/?q=Chelsea+Market+New+York',
          visited: false
        }
      ]
    },
    {
      day: 2,
      date: 'Jan 31',
      title: 'Day 2 - Manhattan Classics',
      items: [
        {
          id: 'd2-1',
          name: 'Top of the Rock',
          address: '45 Rockefeller Plaza',
          time: '9:00 AM',
          mapUrl: 'https://maps.google.com/?q=Top+of+the+Rock+New+York',
          visited: false
        },
        {
          id: 'd2-2',
          name: 'Central Park',
          address: 'Enter at 59th St',
          time: '11:00 AM',
          mapUrl: 'https://maps.google.com/?q=Central+Park+59th+Street',
          visited: false
        },
        {
          id: 'd2-3',
          name: 'Museum of Modern Art (MoMA)',
          address: '11 W 53rd St, NY 10019',
          time: '2:00 PM',
          mapUrl: 'https://maps.google.com/?q=MoMA+New+York',
          visited: false
        },
        {
          id: 'd2-4',
          name: 'Times Square',
          address: '42nd St & Broadway',
          time: '7:00 PM',
          mapUrl: 'https://maps.google.com/?q=Times+Square+New+York',
          visited: false
        }
      ]
    },
    {
      day: 3,
      date: 'Feb 1',
      title: 'Day 3 - Downtown & Brooklyn',
      items: [
        {
          id: 'd3-1',
          name: 'Statue of Liberty',
          address: 'Battery Park Ferry',
          time: '9:00 AM',
          mapUrl: 'https://maps.google.com/?q=Battery+Park+Ferry+New+York',
          visited: false
        },
        {
          id: 'd3-2',
          name: '9/11 Memorial',
          address: '180 Greenwich St',
          time: '1:00 PM',
          mapUrl: 'https://maps.google.com/?q=911+Memorial+New+York',
          visited: false
        },
        {
          id: 'd3-3',
          name: 'Brooklyn Bridge Walk',
          address: 'Start from Manhattan side',
          time: '3:30 PM',
          mapUrl: 'https://maps.google.com/?q=Brooklyn+Bridge+Manhattan+Entrance',
          visited: false
        },
        {
          id: 'd3-4',
          name: 'DUMBO & Brooklyn Bridge Park',
          address: 'Main St, Brooklyn',
          time: '5:00 PM',
          mapUrl: 'https://maps.google.com/?q=DUMBO+Brooklyn',
          visited: false
        }
      ]
    },
    {
      day: 4,
      date: 'Feb 2',
      title: 'Day 4 - Upper East Side',
      items: [
        {
          id: 'd4-1',
          name: 'The Met Museum',
          address: '1000 5th Ave',
          time: '10:00 AM',
          mapUrl: 'https://maps.google.com/?q=Metropolitan+Museum+New+York',
          visited: false
        },
        {
          id: 'd4-2',
          name: 'Guggenheim Museum',
          address: '1071 5th Ave',
          time: '2:00 PM',
          mapUrl: 'https://maps.google.com/?q=Guggenheim+Museum+New+York',
          visited: false
        },
        {
          id: 'd4-3',
          name: 'Upper East Side walk',
          address: 'Madison Ave shopping',
          time: '4:00 PM',
          mapUrl: 'https://maps.google.com/?q=Madison+Avenue+Upper+East+Side',
          visited: false
        }
      ]
    },
    {
      day: 5,
      date: 'Feb 3',
      title: 'Day 5 - SoHo & Village',
      items: [
        {
          id: 'd5-1',
          name: 'SoHo Shopping',
          address: 'Broadway & Spring St',
          time: '10:00 AM',
          mapUrl: 'https://maps.google.com/?q=Broadway+Spring+Street+SoHo',
          visited: false
        },
        {
          id: 'd5-2',
          name: "Joe's Pizza",
          address: '7 Carmine St',
          time: '12:30 PM',
          mapUrl: 'https://maps.google.com/?q=Joes+Pizza+Carmine+Street',
          visited: false
        },
        {
          id: 'd5-3',
          name: 'Washington Square Park',
          address: 'Washington Square',
          time: '2:00 PM',
          mapUrl: 'https://maps.google.com/?q=Washington+Square+Park',
          visited: false
        },
        {
          id: 'd5-4',
          name: 'Greenwich Village walk',
          address: 'Bleecker St area',
          time: '3:30 PM',
          mapUrl: 'https://maps.google.com/?q=Bleecker+Street+Greenwich+Village',
          visited: false
        }
      ]
    },
    {
      day: 6,
      date: 'Feb 4',
      title: 'Day 6 - Williamsburg',
      items: [
        {
          id: 'd6-1',
          name: 'Williamsburg Bridge walk',
          address: 'Delancey St entrance',
          time: '10:00 AM',
          mapUrl: 'https://maps.google.com/?q=Williamsburg+Bridge+Manhattan',
          visited: false
        },
        {
          id: 'd6-2',
          name: 'Brooklyn Brewery',
          address: '79 N 11th St, Brooklyn',
          time: '12:00 PM',
          mapUrl: 'https://maps.google.com/?q=Brooklyn+Brewery',
          visited: false
        },
        {
          id: 'd6-3',
          name: 'Smorgasburg',
          address: 'East River State Park',
          time: '2:00 PM',
          mapUrl: 'https://maps.google.com/?q=Smorgasburg+Williamsburg',
          visited: false
        },
        {
          id: 'd6-4',
          name: 'Williamsburg nightlife',
          address: 'Bedford Avenue',
          time: '7:00 PM',
          mapUrl: 'https://maps.google.com/?q=Bedford+Avenue+Williamsburg',
          visited: false
        }
      ]
    },
    {
      day: 7,
      date: 'Feb 5',
      title: 'Day 7 - Midtown & Broadway',
      items: [
        {
          id: 'd7-1',
          name: 'Grand Central Terminal',
          address: '89 E 42nd St',
          time: '10:00 AM',
          mapUrl: 'https://maps.google.com/?q=Grand+Central+Terminal',
          visited: false
        },
        {
          id: 'd7-2',
          name: 'New York Public Library',
          address: '476 5th Ave',
          time: '11:30 AM',
          mapUrl: 'https://maps.google.com/?q=New+York+Public+Library',
          visited: false
        },
        {
          id: 'd7-3',
          name: 'Broadway Matinee Show',
          address: 'Theater District',
          time: '2:00 PM',
          mapUrl: 'https://maps.google.com/?q=Broadway+Theater+District',
          visited: false
        },
        {
          id: 'd7-4',
          name: "Katz's Delicatessen",
          address: '205 E Houston St',
          time: '6:00 PM',
          mapUrl: 'https://maps.google.com/?q=Katzs+Delicatessen',
          visited: false
        }
      ]
    },
    {
      day: 8,
      date: 'Feb 6',
      title: 'Day 8 - Flex Day',
      items: [
        {
          id: 'd8-1',
          name: 'American Museum of Natural History',
          address: 'Central Park West & 79th',
          time: '10:00 AM',
          mapUrl: 'https://maps.google.com/?q=Natural+History+Museum+NYC',
          visited: false
        },
        {
          id: 'd8-2',
          name: 'Upper West Side lunch',
          address: "Zabar's, 2245 Broadway",
          time: '1:00 PM',
          mapUrl: 'https://maps.google.com/?q=Zabars+Broadway+NYC',
          visited: false
        },
        {
          id: 'd8-3',
          name: 'Revisit favorite spots',
          address: 'Your choice',
          time: 'Afternoon',
          mapUrl: 'https://maps.google.com/?q=Manhattan+New+York',
          visited: false
        }
      ]
    },
    {
      day: 9,
      date: 'Feb 7',
      title: 'Day 9 - Last Minute',
      items: [
        {
          id: 'd9-1',
          name: 'Last minute shopping',
          address: 'Fifth Avenue',
          time: '10:00 AM',
          mapUrl: 'https://maps.google.com/?q=Fifth+Avenue+Shopping',
          visited: false
        },
        {
          id: 'd9-2',
          name: 'Pack souvenirs',
          address: 'Hotel',
          time: '2:00 PM',
          mapUrl: 'https://maps.google.com/?q=113+Jane+St+New+York',
          visited: false
        },
        {
          id: 'd9-3',
          name: 'Final NYC dinner',
          address: 'Your favorite spot',
          time: '7:00 PM',
          mapUrl: 'https://maps.google.com/?q=Manhattan+Restaurants',
          visited: false
        }
      ]
    },
    {
      day: 10,
      date: 'Feb 8-9',
      title: 'Day 10 - Departure',
      items: [
        {
          id: 'd10-1',
          name: 'Check out of hotel',
          address: '113 Jane St',
          time: '11:00 AM',
          mapUrl: 'https://maps.google.com/?q=113+Jane+St+New+York',
          visited: false
        },
        {
          id: 'd10-2',
          name: 'Last day activities',
          address: 'Near hotel',
          time: 'Afternoon',
          mapUrl: 'https://maps.google.com/?q=Greenwich+Village',
          visited: false
        },
        {
          id: 'd10-3',
          name: 'Head to JFK Airport',
          address: 'Allow 2-3 hours',
          time: '9:00 PM',
          mapUrl: 'https://maps.google.com/?q=JFK+Airport',
          visited: false
        },
        {
          id: 'd10-4',
          name: 'Flight EVA BR31',
          address: 'JFK Terminal 1',
          time: '1:10 AM (Feb 10)',
          mapUrl: 'https://maps.google.com/?q=JFK+Terminal+1',
          visited: false
        }
      ]
    }
  ],

  // Wishlist - things to do in NYC/US
  wishlist: [
    {
      category: 'Food & Drinks',
      items: [
        { id: 'w1', name: 'NYC Pizza slice', note: 'Try Joe\'s Pizza or Prince Street Pizza', done: false },
        { id: 'w2', name: 'New York Bagel', note: 'Russ & Daughters or Ess-a-Bagel', done: false },
        { id: 'w3', name: 'Cheesecake', note: 'Junior\'s or Eileen\'s', done: false }
      ]
    },
    {
      category: 'Attractions',
      items: [
        { id: 'w4', name: 'Empire State Building', note: 'Sunset views recommended', done: false },
        { id: 'w5', name: 'Brooklyn Bridge walk', note: 'Early morning to avoid crowds', done: false },
        { id: 'w6', name: 'High Line', note: 'Elevated park on west side', done: false }
      ]
    },
    {
      category: 'Shopping',
      items: [
        { id: 'w7', name: 'Fifth Avenue', note: 'Flagship stores', done: false },
        { id: 'w8', name: 'SoHo', note: 'Boutiques and street shopping', done: false }
      ]
    },
    {
      category: 'Experiences',
      items: [
        { id: 'w9', name: 'Broadway show', note: 'Check TKTS for discounts', done: false },
        { id: 'w10', name: 'Subway ride', note: 'True NYC experience', done: false }
      ]
    }
  ]
};
