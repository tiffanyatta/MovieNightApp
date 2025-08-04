import java.util.Scanner;

// Author: Tiffany Atta
// Description: Movie Night Budget Calculator

public class MovieNight {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);


        boolean withinBudget;
        double moneyCalc;
        double budget;
        double movie_ticket;
        double snack_price;
        double total_cost;
        double moneyLeftover;

        
        System.out.printf("Initial Budget: $");
        budget = input.nextDouble();

        System.out.printf("Movie Ticket Price: $");
        movie_ticket = input.nextDouble();

        System.out.printf("Snack Price Per Person: $");
        snack_price = input.nextDouble();

        
        total_cost = movie_ticket + snack_price;
        moneyCalc = (int)(budget / total_cost);
        moneyLeftover = budget % total_cost;
        withinBudget = total_cost <= budget;

        
        System.out.printf("Total Cost Per Person: $%.2f\n", total_cost);
        System.out.println("You can invite " + (int)moneyCalc + " friends.");
        System.out.println("Is it within Budget? " + withinBudget);
        System.out.printf("Money Leftover: $%.2f\n", moneyLeftover);
        System.out.printf("Each person pays: $%.2f\n",  total_cost);

        input.close();
    }
}