$(document).ready(function() {
    $("#evaluate-btn").click(function() {
      // Get total amount and percentages
      const totalAmount = parseFloat($("#amount").val());
      const roomRentPerc = parseFloat($("#room-rent-perc").val());
      const accessoriesPerc = parseFloat($("#accessories-perc").val());
      const emergencyPerc = parseFloat($("#emergency-perc").val());
      const savingPerc = parseFloat($("#saving-perc").val());
  
      // Validation
      if (isNaN(totalAmount) || totalAmount <= 0) {
        alert("Please enter a valid amount to manage.");
        return;
      }
  
      const totalPercentage = roomRentPerc + accessoriesPerc + emergencyPerc + savingPerc;
  
      if (totalPercentage !== 100) {
        alert("The total percentage must be 100. Please adjust the values.");
        return;
      }
  
      // Calculate individual amounts
      const roomRentAmount = (totalAmount * roomRentPerc) / 100;
      const accessoriesAmount = (totalAmount * accessoriesPerc) / 100;
      const emergencyAmount = (totalAmount * emergencyPerc) / 100;
      const savingAmount = (totalAmount * savingPerc) / 100;
  
      // Display results
      $("#room-rent-result").html("Rs. " + roomRentAmount.toFixed(2));
      $("#accessories-result").html("Rs. " + accessoriesAmount.toFixed(2));
      $("#emergency-result").html("Rs. " + emergencyAmount.toFixed(2));
      $("#saving-result").html("Rs. " + savingAmount.toFixed(2));
    });
  });
  