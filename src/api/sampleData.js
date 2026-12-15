// Sample data for the live demo.
//
// These screens talk to a PHP API under /api/ct/, and that API is not part of
// this repository (see the README). On GitHub Pages there is nothing to answer
// those requests, so src/api/client.js falls back to the answers built from the
// records below. That is why the tables show rows instead of "No data available".
//
// The records are made up for the demo: a fictional pharmacy in Tanta with real
// medicine names, Egyptian pound prices and invoices that add up. They are not
// real patients, suppliers or stock, and nothing is saved. Every invoice line is
// priced from the item it points at, so the totals match the item table.

export const seed = {
  companies: [
  {
    "id": "1",
    "code": "EVA",
    "name": "EVA Pharma",
    "address": "El Obour, Qalyubia",
    "phone": "022 345 6789",
    "dateCreated": "2024-11-04",
    "otherDetails": "Net 30"
  },
  {
    "id": "2",
    "code": "AMO",
    "name": "Amoun Pharmaceutical",
    "address": "El Salam City, Cairo",
    "phone": "022 655 1234",
    "dateCreated": "2024-11-18",
    "otherDetails": "Net 45"
  },
  {
    "id": "3",
    "code": "AMR",
    "name": "Amriya Pharmaceutical Industries",
    "address": "6th of October, Giza",
    "phone": "023 820 4411",
    "dateCreated": "2024-12-02",
    "otherDetails": "Net 30"
  },
  {
    "id": "4",
    "code": "ALX",
    "name": "Alexandria Company for Pharmaceuticals",
    "address": "Amreya, Alexandria",
    "phone": "034 290 7711",
    "dateCreated": "2025-01-15",
    "otherDetails": "Net 45"
  },
  {
    "id": "5",
    "code": "MEM",
    "name": "Memphis Pharmaceuticals",
    "address": "6th of October, Giza",
    "phone": "023 820 1234",
    "dateCreated": "2025-02-09",
    "otherDetails": "Cash on delivery"
  },
  {
    "id": "6",
    "code": "OCT",
    "name": "October Pharma",
    "address": "6th of October, Giza",
    "phone": "023 830 2255",
    "dateCreated": "2025-03-21",
    "otherDetails": "Net 30"
  },
  {
    "id": "7",
    "code": "GSK",
    "name": "GSK Egypt",
    "address": "El Salam City, Cairo",
    "phone": "022 503 0000",
    "dateCreated": "2025-05-06",
    "otherDetails": "Net 60"
  },
  {
    "id": "8",
    "code": "SAN",
    "name": "Sanofi Egypt",
    "address": "New Cairo, Cairo",
    "phone": "022 461 8000",
    "dateCreated": "2025-06-17",
    "otherDetails": "Net 60"
  },
  {
    "id": "9",
    "code": "NOV",
    "name": "Novartis Egypt",
    "address": "Nasr City, Cairo",
    "phone": "022 401 2345",
    "dateCreated": "2025-08-03",
    "otherDetails": "Net 60"
  },
  {
    "id": "10",
    "code": "PFZ",
    "name": "Pfizer Egypt",
    "address": "New Cairo, Cairo",
    "phone": "022 456 7000",
    "dateCreated": "2025-09-14",
    "otherDetails": "Net 45"
  }
],
  stores: [
  {
    "id": "1",
    "name": "Main Store",
    "address": "El Geish Street, Tanta",
    "phone": "040 333 1234",
    "otherDetails": "Dispensing counter and front shop",
    "storeManager": "Hassan Adel"
  },
  {
    "id": "2",
    "name": "Branch Store",
    "address": "Said Street, Tanta",
    "phone": "040 333 5678",
    "otherDetails": "Cold room for insulin and vaccines",
    "storeManager": "Mona Farid"
  },
  {
    "id": "3",
    "name": "Back Store",
    "address": "El Geish Street, Tanta",
    "phone": "040 333 9012",
    "otherDetails": "Overflow stock and seasonal lines",
    "storeManager": "Hassan Adel"
  }
],
  items: [
  {
    "id": "1",
    "name": "Paracetamol 500mg Tablets 20's",
    "code": "PCM-500",
    "category": "Analgesic",
    "company_name": "EVA Pharma",
    "store_name": "Main Store",
    "buyPrice": "14.00",
    "salePrice": "20.00",
    "minimumQuantity": "40"
  },
  {
    "id": "2",
    "name": "Cetal 500mg Tablets 20's",
    "code": "CET-500",
    "category": "Analgesic",
    "company_name": "Amriya Pharmaceutical Industries",
    "store_name": "Main Store",
    "buyPrice": "15.50",
    "salePrice": "22.00",
    "minimumQuantity": "40"
  },
  {
    "id": "3",
    "name": "Panadol Extra Tablets 24's",
    "code": "PND-X24",
    "category": "Analgesic",
    "company_name": "GSK Egypt",
    "store_name": "Main Store",
    "buyPrice": "30.00",
    "salePrice": "39.00",
    "minimumQuantity": "30"
  },
  {
    "id": "4",
    "name": "Paramol 500mg Tablets 24's",
    "code": "PRM-500",
    "category": "Analgesic",
    "company_name": "Alexandria Company for Pharmaceuticals",
    "store_name": "Main Store",
    "buyPrice": "17.00",
    "salePrice": "24.00",
    "minimumQuantity": "30"
  },
  {
    "id": "5",
    "name": "Ibuprofen 400mg Tablets 20's",
    "code": "IBU-400",
    "category": "Analgesic",
    "company_name": "Alexandria Company for Pharmaceuticals",
    "store_name": "Main Store",
    "buyPrice": "21.00",
    "salePrice": "30.00",
    "minimumQuantity": "25"
  },
  {
    "id": "6",
    "name": "Diclofenac 50mg Tablets 20's",
    "code": "DIC-50",
    "category": "Analgesic",
    "company_name": "Memphis Pharmaceuticals",
    "store_name": "Main Store",
    "buyPrice": "24.00",
    "salePrice": "34.00",
    "minimumQuantity": "20"
  },
  {
    "id": "7",
    "name": "Amoxicillin 500mg Capsules 16's",
    "code": "AMX-500",
    "category": "Antibiotic",
    "company_name": "EVA Pharma",
    "store_name": "Main Store",
    "buyPrice": "42.00",
    "salePrice": "58.00",
    "minimumQuantity": "30"
  },
  {
    "id": "8",
    "name": "Augmentin 1g Tablets 14's",
    "code": "AUG-1G",
    "category": "Antibiotic",
    "company_name": "GSK Egypt",
    "store_name": "Main Store",
    "buyPrice": "195.00",
    "salePrice": "245.00",
    "minimumQuantity": "12"
  },
  {
    "id": "9",
    "name": "Azithromycin 500mg Tablets 3's",
    "code": "AZI-500",
    "category": "Antibiotic",
    "company_name": "Amoun Pharmaceutical",
    "store_name": "Branch Store",
    "buyPrice": "78.00",
    "salePrice": "105.00",
    "minimumQuantity": "15"
  },
  {
    "id": "10",
    "name": "Ciprofloxacin 500mg Tablets 10's",
    "code": "CIP-500",
    "category": "Antibiotic",
    "company_name": "Amoun Pharmaceutical",
    "store_name": "Branch Store",
    "buyPrice": "55.00",
    "salePrice": "74.00",
    "minimumQuantity": "15"
  },
  {
    "id": "11",
    "name": "Antinal 200mg Capsules 12's",
    "code": "ANT-200",
    "category": "Antidiarrhoeal",
    "company_name": "Amriya Pharmaceutical Industries",
    "store_name": "Main Store",
    "buyPrice": "26.00",
    "salePrice": "36.00",
    "minimumQuantity": "25"
  },
  {
    "id": "12",
    "name": "Metformin 850mg Tablets 30's",
    "code": "MET-850",
    "category": "Antidiabetic",
    "company_name": "Amoun Pharmaceutical",
    "store_name": "Branch Store",
    "buyPrice": "33.00",
    "salePrice": "45.00",
    "minimumQuantity": "30"
  },
  {
    "id": "13",
    "name": "Insulin Glargine 100IU/ml Pen 3ml",
    "code": "INS-GLA",
    "category": "Antidiabetic",
    "company_name": "Sanofi Egypt",
    "store_name": "Branch Store",
    "buyPrice": "235.00",
    "salePrice": "295.00",
    "minimumQuantity": "10"
  },
  {
    "id": "14",
    "name": "Amlodipine 5mg Tablets 30's",
    "code": "AML-5",
    "category": "Cardiovascular",
    "company_name": "October Pharma",
    "store_name": "Branch Store",
    "buyPrice": "28.00",
    "salePrice": "38.00",
    "minimumQuantity": "25"
  },
  {
    "id": "15",
    "name": "Atorvastatin 20mg Tablets 30's",
    "code": "ATV-20",
    "category": "Cardiovascular",
    "company_name": "October Pharma",
    "store_name": "Branch Store",
    "buyPrice": "62.00",
    "salePrice": "82.00",
    "minimumQuantity": "20"
  },
  {
    "id": "16",
    "name": "Bisoprolol 5mg Tablets 30's",
    "code": "BIS-5",
    "category": "Cardiovascular",
    "company_name": "Amoun Pharmaceutical",
    "store_name": "Branch Store",
    "buyPrice": "35.00",
    "salePrice": "47.00",
    "minimumQuantity": "20"
  },
  {
    "id": "17",
    "name": "Omeprazole 20mg Capsules 14's",
    "code": "OMP-20",
    "category": "Antacid",
    "company_name": "Amoun Pharmaceutical",
    "store_name": "Main Store",
    "buyPrice": "38.00",
    "salePrice": "52.00",
    "minimumQuantity": "20"
  },
  {
    "id": "18",
    "name": "Magnesium Hydroxide Suspension 200ml",
    "code": "MGS-200",
    "category": "Antacid",
    "company_name": "Memphis Pharmaceuticals",
    "store_name": "Main Store",
    "buyPrice": "29.00",
    "salePrice": "40.00",
    "minimumQuantity": "15"
  },
  {
    "id": "19",
    "name": "Cetirizine 10mg Tablets 20's",
    "code": "CET-10",
    "category": "Antihistamine",
    "company_name": "Amriya Pharmaceutical Industries",
    "store_name": "Main Store",
    "buyPrice": "19.00",
    "salePrice": "27.00",
    "minimumQuantity": "25"
  },
  {
    "id": "20",
    "name": "Telfast 180mg Tablets 20's",
    "code": "TLF-180",
    "category": "Antihistamine",
    "company_name": "Sanofi Egypt",
    "store_name": "Branch Store",
    "buyPrice": "145.00",
    "salePrice": "185.00",
    "minimumQuantity": "10"
  },
  {
    "id": "21",
    "name": "Ventolin Inhaler 100mcg",
    "code": "VNT-100",
    "category": "Respiratory",
    "company_name": "GSK Egypt",
    "store_name": "Branch Store",
    "buyPrice": "88.00",
    "salePrice": "112.00",
    "minimumQuantity": "12"
  },
  {
    "id": "22",
    "name": "Carbocisteine Syrup 125mg/5ml 120ml",
    "code": "CBS-120",
    "category": "Respiratory",
    "company_name": "Alexandria Company for Pharmaceuticals",
    "store_name": "Main Store",
    "buyPrice": "34.00",
    "salePrice": "46.00",
    "minimumQuantity": "20"
  },
  {
    "id": "23",
    "name": "Vitamin D3 50000IU Capsules 8's",
    "code": "VD3-50K",
    "category": "Supplement",
    "company_name": "October Pharma",
    "store_name": "Main Store",
    "buyPrice": "48.00",
    "salePrice": "64.00",
    "minimumQuantity": "20"
  },
  {
    "id": "24",
    "name": "Ferrous Fumarate 200mg Capsules 30's",
    "code": "FE-200",
    "category": "Supplement",
    "company_name": "Memphis Pharmaceuticals",
    "store_name": "Main Store",
    "buyPrice": "32.00",
    "salePrice": "44.00",
    "minimumQuantity": "20"
  },
  {
    "id": "25",
    "name": "Centrum Adults 30's",
    "code": "CEN-30",
    "category": "Supplement",
    "company_name": "Pfizer Egypt",
    "store_name": "Main Store",
    "buyPrice": "210.00",
    "salePrice": "265.00",
    "minimumQuantity": "10"
  },
  {
    "id": "26",
    "name": "Povidone Iodine 10% Solution 120ml",
    "code": "PVI-120",
    "category": "Antiseptic",
    "company_name": "EVA Pharma",
    "store_name": "Back Store",
    "buyPrice": "36.00",
    "salePrice": "48.00",
    "minimumQuantity": "15"
  },
  {
    "id": "27",
    "name": "Chloramphenicol Eye Ointment 5g",
    "code": "CHE-5",
    "category": "Ophthalmic",
    "company_name": "Memphis Pharmaceuticals",
    "store_name": "Back Store",
    "buyPrice": "22.00",
    "salePrice": "31.00",
    "minimumQuantity": "15"
  },
  {
    "id": "28",
    "name": "Hydrocortisone Cream 1% 15g",
    "code": "HDC-15",
    "category": "Dermatology",
    "company_name": "Memphis Pharmaceuticals",
    "store_name": "Back Store",
    "buyPrice": "25.00",
    "salePrice": "35.00",
    "minimumQuantity": "15"
  },
  {
    "id": "29",
    "name": "Oral Rehydration Salts 20 Sachets",
    "code": "ORS-20",
    "category": "Antidiarrhoeal",
    "company_name": "Memphis Pharmaceuticals",
    "store_name": "Back Store",
    "buyPrice": "40.00",
    "salePrice": "54.00",
    "minimumQuantity": "20"
  },
  {
    "id": "30",
    "name": "Salbutamol Syrup 2mg/5ml 100ml",
    "code": "SLB-100",
    "category": "Respiratory",
    "company_name": "EVA Pharma",
    "store_name": "Back Store",
    "buyPrice": "27.00",
    "salePrice": "38.00",
    "minimumQuantity": "15"
  }
],
  suppliers: [
  {
    "id": "1",
    "name": "Ibn Sina Pharma",
    "phone": "022 345 1111",
    "ownerName": "Ahmed Selim",
    "ownerPhone": "0100 123 4567",
    "managerName": "Karim Fouad",
    "managerPhone": "0100 765 4321",
    "address": "El Marg, Cairo"
  },
  {
    "id": "2",
    "name": "United Company for Pharmacies",
    "phone": "022 345 2222",
    "ownerName": "Nadia Kamal",
    "ownerPhone": "0111 234 5678",
    "managerName": "Sherif Amin",
    "managerPhone": "0111 876 5432",
    "address": "Mohandessin, Giza"
  },
  {
    "id": "3",
    "name": "Multipharma",
    "phone": "022 345 3333",
    "ownerName": "Hany Rashad",
    "ownerPhone": "0122 345 6789",
    "managerName": "Dalia Nabil",
    "managerPhone": "0122 987 6543",
    "address": "Nasr City, Cairo"
  },
  {
    "id": "4",
    "name": "Delta Medical Supplies",
    "phone": "040 333 4444",
    "ownerName": "Tarek Helal",
    "ownerPhone": "0122 345 6711",
    "managerName": "Yara Sami",
    "managerPhone": "0122 987 6511",
    "address": "El Geish Street, Tanta"
  },
  {
    "id": "5",
    "name": "El Gharbia Medical Distribution",
    "phone": "040 340 5566",
    "ownerName": "Sameh Abou Zeid",
    "ownerPhone": "0106 111 2233",
    "managerName": "Rania Adel",
    "managerPhone": "0106 444 5566",
    "address": "El Bahr Street, Tanta"
  }
],
  customers: [
  {
    "id": "1",
    "name": "Sara Mahmoud",
    "gender": "Female",
    "phone": "0100 111 2233",
    "address": "El Bahr Street, Tanta",
    "startDate": "2025-03-02",
    "birthDate": "1994-07-19",
    "otherDetails": "Hypertension, monthly amlodipine refill"
  },
  {
    "id": "2",
    "name": "Omar Khaled",
    "gender": "Male",
    "phone": "0111 222 3344",
    "address": "Said Street, Tanta",
    "startDate": "2025-03-14",
    "birthDate": "1988-11-05",
    "otherDetails": "Occasional migraine"
  },
  {
    "id": "3",
    "name": "Hoda Ibrahim",
    "gender": "Female",
    "phone": "0122 333 4455",
    "address": "El Geish Street, Tanta",
    "startDate": "2025-04-01",
    "birthDate": "1971-02-23",
    "otherDetails": "Penicillin allergy"
  },
  {
    "id": "4",
    "name": "Youssef Adel",
    "gender": "Male",
    "phone": "0103 444 5566",
    "address": "Sidi El Sayed, Tanta",
    "startDate": "2025-04-19",
    "birthDate": "2001-09-30",
    "otherDetails": "Type 1 diabetes, insulin every month"
  },
  {
    "id": "5",
    "name": "Mariam Fouad",
    "gender": "Female",
    "phone": "0114 555 6677",
    "address": "El Salam Street, Tanta",
    "startDate": "2025-05-06",
    "birthDate": "1996-12-11",
    "otherDetails": "Monthly supplement refill"
  },
  {
    "id": "6",
    "name": "Khaled Mostafa",
    "gender": "Male",
    "phone": "0128 666 7788",
    "address": "El Geish Street, Tanta",
    "startDate": "2025-06-21",
    "birthDate": "1965-04-08",
    "otherDetails": "Type 2 diabetes, metformin"
  },
  {
    "id": "7",
    "name": "Nourhan Samir",
    "gender": "Female",
    "phone": "0111 777 8899",
    "address": "El Nil Street, Tanta",
    "startDate": "2025-07-30",
    "birthDate": "1999-01-27",
    "otherDetails": "Iron supplement, pregnancy follow-up"
  },
  {
    "id": "8",
    "name": "Ahmed Abdel Rahman",
    "gender": "Male",
    "phone": "0109 888 9900",
    "address": "El Mahatta Square, Tanta",
    "startDate": "2025-09-12",
    "birthDate": "1979-06-14",
    "otherDetails": "Asthma, inhaler refill"
  },
  {
    "id": "9",
    "name": "Dalia Hassan",
    "gender": "Female",
    "phone": "0127 999 0011",
    "address": "Zefta Road, Tanta",
    "startDate": "2025-10-25",
    "birthDate": "1990-08-03",
    "otherDetails": "Seasonal allergy"
  },
  {
    "id": "10",
    "name": "Mostafa Zaki",
    "gender": "Male",
    "phone": "0106 121 3141",
    "address": "El Geish Street, Tanta",
    "startDate": "2026-01-08",
    "birthDate": "1958-03-19",
    "otherDetails": "Cardiac, bisoprolol and atorvastatin"
  }
],
  invoicesIn: [
  {
    "id": "1001",
    "emp_name": "Tuka Belal",
    "supp_name": "Ibn Sina Pharma",
    "dateCreated": "2026-10-20",
    "total": "1848.00"
  },
  {
    "id": "1002",
    "emp_name": "Hassan Adel",
    "supp_name": "United Company for Pharmacies",
    "dateCreated": "2026-10-26",
    "total": "2440.00"
  },
  {
    "id": "1003",
    "emp_name": "Tuka Belal",
    "supp_name": "Delta Medical Supplies",
    "dateCreated": "2026-11-02",
    "total": "2730.00"
  },
  {
    "id": "1004",
    "emp_name": "Mona Farid",
    "supp_name": "Multipharma",
    "dateCreated": "2026-11-09",
    "total": "2270.00"
  },
  {
    "id": "1005",
    "emp_name": "Tuka Belal",
    "supp_name": "Ibn Sina Pharma",
    "dateCreated": "2026-11-16",
    "total": "1865.00"
  },
  {
    "id": "1006",
    "emp_name": "Hassan Adel",
    "supp_name": "El Gharbia Medical Distribution",
    "dateCreated": "2026-11-23",
    "total": "2150.00"
  },
  {
    "id": "1007",
    "emp_name": "Tuka Belal",
    "supp_name": "United Company for Pharmacies",
    "dateCreated": "2026-11-30",
    "total": "2955.00"
  },
  {
    "id": "1008",
    "emp_name": "Mona Farid",
    "supp_name": "Delta Medical Supplies",
    "dateCreated": "2026-12-04",
    "total": "1792.00"
  },
  {
    "id": "1009",
    "emp_name": "Tuka Belal",
    "supp_name": "Multipharma",
    "dateCreated": "2026-12-09",
    "total": "2470.00"
  },
  {
    "id": "1010",
    "emp_name": "Hassan Adel",
    "supp_name": "Ibn Sina Pharma",
    "dateCreated": "2026-12-12",
    "total": "2400.00"
  }
],
  invoicesOut: [
  {
    "id": "2001",
    "customer_name": "Sara Mahmoud",
    "emp_name": "Tuka Belal",
    "dateCreated": "2026-10-22",
    "price": "76.00",
    "discount": "0.00",
    "total": "76.00"
  },
  {
    "id": "2002",
    "customer_name": "Omar Khaled",
    "emp_name": "Hassan Adel",
    "dateCreated": "2026-10-27",
    "price": "50.00",
    "discount": "0.00",
    "total": "50.00"
  },
  {
    "id": "2003",
    "customer_name": "Youssef Adel",
    "emp_name": "Mona Farid",
    "dateCreated": "2026-11-03",
    "price": "295.00",
    "discount": "0.00",
    "total": "295.00"
  },
  {
    "id": "2004",
    "customer_name": "Hoda Ibrahim",
    "emp_name": "Tuka Belal",
    "dateCreated": "2026-11-05",
    "price": "272.00",
    "discount": "12.00",
    "total": "260.00"
  },
  {
    "id": "2005",
    "customer_name": "Khaled Mostafa",
    "emp_name": "Hassan Adel",
    "dateCreated": "2026-11-10",
    "price": "172.00",
    "discount": "0.00",
    "total": "172.00"
  },
  {
    "id": "2006",
    "customer_name": "Ahmed Abdel Rahman",
    "emp_name": "Tuka Belal",
    "dateCreated": "2026-11-12",
    "price": "112.00",
    "discount": "0.00",
    "total": "112.00"
  },
  {
    "id": "2007",
    "customer_name": "Mariam Fouad",
    "emp_name": "Tuka Belal",
    "dateCreated": "2026-11-18",
    "price": "152.00",
    "discount": "2.00",
    "total": "150.00"
  },
  {
    "id": "2008",
    "customer_name": "Nourhan Samir",
    "emp_name": "Mona Farid",
    "dateCreated": "2026-11-21",
    "price": "309.00",
    "discount": "0.00",
    "total": "309.00"
  },
  {
    "id": "2009",
    "customer_name": "Dalia Hassan",
    "emp_name": "Hassan Adel",
    "dateCreated": "2026-11-24",
    "price": "185.00",
    "discount": "0.00",
    "total": "185.00"
  },
  {
    "id": "2010",
    "customer_name": "Sara Mahmoud",
    "emp_name": "Tuka Belal",
    "dateCreated": "2026-11-27",
    "price": "90.00",
    "discount": "0.00",
    "total": "90.00"
  },
  {
    "id": "2011",
    "customer_name": "Mostafa Zaki",
    "emp_name": "Tuka Belal",
    "dateCreated": "2026-12-01",
    "price": "168.00",
    "discount": "8.00",
    "total": "160.00"
  },
  {
    "id": "2012",
    "customer_name": "Youssef Adel",
    "emp_name": "Mona Farid",
    "dateCreated": "2026-12-05",
    "price": "315.00",
    "discount": "0.00",
    "total": "315.00"
  },
  {
    "id": "2013",
    "customer_name": "Omar Khaled",
    "emp_name": "Hassan Adel",
    "dateCreated": "2026-12-08",
    "price": "22.00",
    "discount": "0.00",
    "total": "22.00"
  },
  {
    "id": "2014",
    "customer_name": "Mariam Fouad",
    "emp_name": "Tuka Belal",
    "dateCreated": "2026-12-11",
    "price": "104.00",
    "discount": "4.00",
    "total": "100.00"
  }
],
  reports: [
  {
    "id": "1",
    "total": "2400.00",
    "date_created": "2026-12-12"
  },
  {
    "id": "2",
    "total": "100.00",
    "date_created": "2026-12-11"
  },
  {
    "id": "3",
    "total": "315.00",
    "date_created": "2026-12-05"
  },
  {
    "id": "4",
    "total": "2955.00",
    "date_created": "2026-11-30"
  },
  {
    "id": "5",
    "total": "90.00",
    "date_created": "2026-11-27"
  },
  {
    "id": "6",
    "total": "260.00",
    "date_created": "2026-11-05"
  }
],
  invoiceInLines: {
  "1001": [
    {
      "itemId": "1",
      "item_name": "Paracetamol 500mg Tablets 20's",
      "itemCount": "60",
      "buyPrice": "14.00",
      "total_price": "840.00"
    },
    {
      "itemId": "7",
      "item_name": "Amoxicillin 500mg Capsules 16's",
      "itemCount": "24",
      "buyPrice": "42.00",
      "total_price": "1008.00"
    }
  ],
  "1002": [
    {
      "itemId": "8",
      "item_name": "Augmentin 1g Tablets 14's",
      "itemCount": "8",
      "buyPrice": "195.00",
      "total_price": "1560.00"
    },
    {
      "itemId": "21",
      "item_name": "Ventolin Inhaler 100mcg",
      "itemCount": "10",
      "buyPrice": "88.00",
      "total_price": "880.00"
    }
  ],
  "1003": [
    {
      "itemId": "12",
      "item_name": "Metformin 850mg Tablets 30's",
      "itemCount": "40",
      "buyPrice": "33.00",
      "total_price": "1320.00"
    },
    {
      "itemId": "13",
      "item_name": "Insulin Glargine 100IU/ml Pen 3ml",
      "itemCount": "6",
      "buyPrice": "235.00",
      "total_price": "1410.00"
    }
  ],
  "1004": [
    {
      "itemId": "9",
      "item_name": "Azithromycin 500mg Tablets 3's",
      "itemCount": "15",
      "buyPrice": "78.00",
      "total_price": "1170.00"
    },
    {
      "itemId": "10",
      "item_name": "Ciprofloxacin 500mg Tablets 10's",
      "itemCount": "20",
      "buyPrice": "55.00",
      "total_price": "1100.00"
    }
  ],
  "1005": [
    {
      "itemId": "17",
      "item_name": "Omeprazole 20mg Capsules 14's",
      "itemCount": "30",
      "buyPrice": "38.00",
      "total_price": "1140.00"
    },
    {
      "itemId": "18",
      "item_name": "Magnesium Hydroxide Suspension 200ml",
      "itemCount": "25",
      "buyPrice": "29.00",
      "total_price": "725.00"
    }
  ],
  "1006": [
    {
      "itemId": "3",
      "item_name": "Panadol Extra Tablets 24's",
      "itemCount": "40",
      "buyPrice": "30.00",
      "total_price": "1200.00"
    },
    {
      "itemId": "19",
      "item_name": "Cetirizine 10mg Tablets 20's",
      "itemCount": "50",
      "buyPrice": "19.00",
      "total_price": "950.00"
    }
  ],
  "1007": [
    {
      "itemId": "14",
      "item_name": "Amlodipine 5mg Tablets 30's",
      "itemCount": "30",
      "buyPrice": "28.00",
      "total_price": "840.00"
    },
    {
      "itemId": "15",
      "item_name": "Atorvastatin 20mg Tablets 30's",
      "itemCount": "20",
      "buyPrice": "62.00",
      "total_price": "1240.00"
    },
    {
      "itemId": "16",
      "item_name": "Bisoprolol 5mg Tablets 30's",
      "itemCount": "25",
      "buyPrice": "35.00",
      "total_price": "875.00"
    }
  ],
  "1008": [
    {
      "itemId": "23",
      "item_name": "Vitamin D3 50000IU Capsules 8's",
      "itemCount": "24",
      "buyPrice": "48.00",
      "total_price": "1152.00"
    },
    {
      "itemId": "24",
      "item_name": "Ferrous Fumarate 200mg Capsules 30's",
      "itemCount": "20",
      "buyPrice": "32.00",
      "total_price": "640.00"
    }
  ],
  "1009": [
    {
      "itemId": "20",
      "item_name": "Telfast 180mg Tablets 20's",
      "itemCount": "10",
      "buyPrice": "145.00",
      "total_price": "1450.00"
    },
    {
      "itemId": "22",
      "item_name": "Carbocisteine Syrup 125mg/5ml 120ml",
      "itemCount": "30",
      "buyPrice": "34.00",
      "total_price": "1020.00"
    }
  ],
  "1010": [
    {
      "itemId": "25",
      "item_name": "Centrum Adults 30's",
      "itemCount": "8",
      "buyPrice": "210.00",
      "total_price": "1680.00"
    },
    {
      "itemId": "26",
      "item_name": "Povidone Iodine 10% Solution 120ml",
      "itemCount": "20",
      "buyPrice": "36.00",
      "total_price": "720.00"
    }
  ]
},
  invoiceOutLines: {
  "2001": [
    {
      "itemId": "14",
      "item_name": "Amlodipine 5mg Tablets 30's",
      "itemCount": "2",
      "salePrice": "38.00",
      "total_price": "76.00"
    }
  ],
  "2002": [
    {
      "itemId": "5",
      "item_name": "Ibuprofen 400mg Tablets 20's",
      "itemCount": "1",
      "salePrice": "30.00",
      "total_price": "30.00"
    },
    {
      "itemId": "1",
      "item_name": "Paracetamol 500mg Tablets 20's",
      "itemCount": "1",
      "salePrice": "20.00",
      "total_price": "20.00"
    }
  ],
  "2003": [
    {
      "itemId": "13",
      "item_name": "Insulin Glargine 100IU/ml Pen 3ml",
      "itemCount": "1",
      "salePrice": "295.00",
      "total_price": "295.00"
    }
  ],
  "2004": [
    {
      "itemId": "8",
      "item_name": "Augmentin 1g Tablets 14's",
      "itemCount": "1",
      "salePrice": "245.00",
      "total_price": "245.00"
    },
    {
      "itemId": "19",
      "item_name": "Cetirizine 10mg Tablets 20's",
      "itemCount": "1",
      "salePrice": "27.00",
      "total_price": "27.00"
    }
  ],
  "2005": [
    {
      "itemId": "12",
      "item_name": "Metformin 850mg Tablets 30's",
      "itemCount": "2",
      "salePrice": "45.00",
      "total_price": "90.00"
    },
    {
      "itemId": "15",
      "item_name": "Atorvastatin 20mg Tablets 30's",
      "itemCount": "1",
      "salePrice": "82.00",
      "total_price": "82.00"
    }
  ],
  "2006": [
    {
      "itemId": "21",
      "item_name": "Ventolin Inhaler 100mcg",
      "itemCount": "1",
      "salePrice": "112.00",
      "total_price": "112.00"
    }
  ],
  "2007": [
    {
      "itemId": "23",
      "item_name": "Vitamin D3 50000IU Capsules 8's",
      "itemCount": "1",
      "salePrice": "64.00",
      "total_price": "64.00"
    },
    {
      "itemId": "24",
      "item_name": "Ferrous Fumarate 200mg Capsules 30's",
      "itemCount": "2",
      "salePrice": "44.00",
      "total_price": "88.00"
    }
  ],
  "2008": [
    {
      "itemId": "24",
      "item_name": "Ferrous Fumarate 200mg Capsules 30's",
      "itemCount": "1",
      "salePrice": "44.00",
      "total_price": "44.00"
    },
    {
      "itemId": "25",
      "item_name": "Centrum Adults 30's",
      "itemCount": "1",
      "salePrice": "265.00",
      "total_price": "265.00"
    }
  ],
  "2009": [
    {
      "itemId": "20",
      "item_name": "Telfast 180mg Tablets 20's",
      "itemCount": "1",
      "salePrice": "185.00",
      "total_price": "185.00"
    }
  ],
  "2010": [
    {
      "itemId": "14",
      "item_name": "Amlodipine 5mg Tablets 30's",
      "itemCount": "1",
      "salePrice": "38.00",
      "total_price": "38.00"
    },
    {
      "itemId": "17",
      "item_name": "Omeprazole 20mg Capsules 14's",
      "itemCount": "1",
      "salePrice": "52.00",
      "total_price": "52.00"
    }
  ],
  "2011": [
    {
      "itemId": "16",
      "item_name": "Bisoprolol 5mg Tablets 30's",
      "itemCount": "1",
      "salePrice": "47.00",
      "total_price": "47.00"
    },
    {
      "itemId": "15",
      "item_name": "Atorvastatin 20mg Tablets 30's",
      "itemCount": "1",
      "salePrice": "82.00",
      "total_price": "82.00"
    },
    {
      "itemId": "3",
      "item_name": "Panadol Extra Tablets 24's",
      "itemCount": "1",
      "salePrice": "39.00",
      "total_price": "39.00"
    }
  ],
  "2012": [
    {
      "itemId": "13",
      "item_name": "Insulin Glargine 100IU/ml Pen 3ml",
      "itemCount": "1",
      "salePrice": "295.00",
      "total_price": "295.00"
    },
    {
      "itemId": "1",
      "item_name": "Paracetamol 500mg Tablets 20's",
      "itemCount": "1",
      "salePrice": "20.00",
      "total_price": "20.00"
    }
  ],
  "2013": [
    {
      "itemId": "2",
      "item_name": "Cetal 500mg Tablets 20's",
      "itemCount": "1",
      "salePrice": "22.00",
      "total_price": "22.00"
    }
  ],
  "2014": [
    {
      "itemId": "7",
      "item_name": "Amoxicillin 500mg Capsules 16's",
      "itemCount": "1",
      "salePrice": "58.00",
      "total_price": "58.00"
    },
    {
      "itemId": "22",
      "item_name": "Carbocisteine Syrup 125mg/5ml 120ml",
      "itemCount": "1",
      "salePrice": "46.00",
      "total_price": "46.00"
    }
  ]
},
  reportLines: {
  "1": [
    {
      "invId": "1010",
      "type": "in",
      "emp_name_inv": "Hassan Adel",
      "supp_name_or_customer": "Ibn Sina Pharma",
      "date_created": "2026-12-12",
      "total_inv": "2400.00"
    }
  ],
  "2": [
    {
      "invId": "2014",
      "type": "out",
      "emp_name_inv": "Tuka Belal",
      "supp_name_or_customer": "Mariam Fouad",
      "date_created": "2026-12-11",
      "total_inv": "100.00"
    }
  ],
  "3": [
    {
      "invId": "2012",
      "type": "out",
      "emp_name_inv": "Mona Farid",
      "supp_name_or_customer": "Youssef Adel",
      "date_created": "2026-12-05",
      "total_inv": "315.00"
    }
  ],
  "4": [
    {
      "invId": "1007",
      "type": "in",
      "emp_name_inv": "Tuka Belal",
      "supp_name_or_customer": "United Company for Pharmacies",
      "date_created": "2026-11-30",
      "total_inv": "2955.00"
    }
  ],
  "5": [
    {
      "invId": "2010",
      "type": "out",
      "emp_name_inv": "Tuka Belal",
      "supp_name_or_customer": "Sara Mahmoud",
      "date_created": "2026-11-27",
      "total_inv": "90.00"
    }
  ],
  "6": [
    {
      "invId": "2004",
      "type": "out",
      "emp_name_inv": "Tuka Belal",
      "supp_name_or_customer": "Hoda Ibrahim",
      "date_created": "2026-11-05",
      "total_inv": "260.00"
    }
  ]
},
};
