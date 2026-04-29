1. It outputs 3
2. It ouputs 150
3. It outputs 150
4. It returns [50, 100, 150], because the finalPrice is pushed into the discounted list, which has a global scope, at each iteration of the loop
5. Returns an error, because i is limited to the scope of the loop
6. Return an error, because discountedPrice is limited to the scope of the loop
7. It outputs 150
8. It returns [50, 100, 150]
9. Returns an error, because i is limited to the scope of the loop
10. It outputs 3
11. Returns an error, because discounted is a constant can cannot be changed from an empty [] to a populated one
12. 
    1. A - student.name
    2. B - student["Grad Year"]
    3. C - student.greeting()
    4. D - student["Favorite Teacher"].name
    5. E - student.courseLoad[0]
 13. 
     1.  A - 32, type coercion converts 2 to a string
     2.  B - 1, type coercion converts 3 to a number because of the '-'
     3.  C - 3, type coercion converts null to a number (0)
     4.  D - 3null, type coercion converts null to a string because of the concatenation operation
     5.  E - 4, type coercion converts true to the number 1
     6.  F - 0, type coercion converts false and null to the number 0 because of the '+'
     7.  G - 3undefined, type coercion converts undefined to a string
     8.  H - NaN, '-' converts both to numbers so undefined is converted to NaN, and 3 - NaN = NaN
 14. 
     1. A - true, '2' is converted to 2 and 2 > 1 == true
     2. B - false, '2' is lexographically greater than '1' in '12'
     3. C - true, '2' is converted to 2 and 2 == 2 is true
     4. D - false, === compares for type as well and 2 and '2' are not the same type
     5. E - false, true is converted to 1, and 1 is not == to 2
     6. F - true, Boolean(2) is true because it is non-zero, so this is true
  15. == compares the values after type coercion, but === compares for both value and type without type coercion
  16. see part2-question16.js
  17. It will return [2, 4, 6]. Every iteration of the for loop calls doSomething(array[i]) which returns array[i]*2 and appends it to newArr. newArr is then returned with every value of array doubled
  18. see part2-question18.js
  19. 1 4 3 2