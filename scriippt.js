function palindrome(mystring) {
    var input = mystring.replace(/[^A-Z0-9]/ig, "").toLowerCase();
    var reversedinput = input.split('').reverse().join('');
    if (input === reversedinput) {
        document.write("<div>" + mystring + " is a palindrome <div>")
    }
    else {
        document.write("<div>" + mystring
            + " it is not palidrome <div>")
    }
}
word = prompt()
palindrome(word)