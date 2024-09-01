#include <stdio.h>
#include <math.h>
double find_SQRT(int number);
double sqrt_newton(int num);
int main()
{
    int number;
    number = 16;
    number = 7;
    printf("\n %.31f, %.31f = %.31f", find_SQRT(number), sqrt_newton(number), sqrt(number));
    return 0;
}
double sqrt_newton(int num) {
    double number = (double) num;
    if (number < 0) {
        return -1; 
    } else if (number == 0 || number == 1) {
        return number;
    }
    double tolerance = 1e-10;
    double guess = number / 2.0;
    double diff = 1.0;
    while (diff > tolerance) {
        double new_guess = 0.5 * (guess + number / guess);
        diff = (guess > new_guess) ? guess - new_guess : new_guess - guess;
        guess = new_guess;
    }
    return guess;
}
double find_SQRT(int number) {
    printf("\nMy number : %d", number);
    int start, end, mid;
    double ans;
    start = 1;
    end = number;
    // // while(1)
    // // {
    //     int mid_sqr;
        
    //     // ITR 1
    //     mid = (start+end)/2;
    //     mid_sqr = mid*mid;
    //     printf("\nstart : %d, end : %d, mid : %d, mid*mid = %d", start, end, mid, mid_sqr);
        
    //     if(number < mid_sqr){
    //         end = mid-1;
    //     }
        
        
    //     // ITR 2
    //     mid = (start+end)/2;
    //     mid_sqr = mid*mid;
    //     printf("\nstart : %d, end : %d, mid : %d, mid*mid = %d", start, end, mid, mid_sqr);
        
    //     if(number == mid_sqr){
    //         ans = mid;
    //     } else if (number > mid_sqr) {
    //         start = mid+1;
    //     }
        
    //     // ITR 3
    //     mid = (start+end)/2;
    //     mid_sqr = mid*mid;
    //     printf("\nstart : %d, end : %d, mid : %d, mid*mid = %d", start, end, mid, mid_sqr);
        
    //     if(number < mid_sqr){
    //         end = mid-1;
    //     }
        
    //     // ITR 4
    //     mid = (start+end)/2;
    //     mid_sqr = mid*mid;
    //     printf("\nstart : %d, end : %d, mid : %d, mid*mid = %d", start, end, mid, mid_sqr);
        
        
        
    // //     break;
    // // }
    
    // decimal value
    while(start<=end) {
        int mid_sqr;
        mid = (start+end)/2;
        mid_sqr = mid*mid;
        printf("\nstart : %d, end : %d, mid : %d, mid*mid = %d ", start, end, mid, mid_sqr);
        
        if (number > mid_sqr) {
            printf("(number > mid_sqr)");
            start = mid+1;
            ans = mid;
        } else if(number == mid_sqr){
            printf("(number = mid_sqr)");
            return mid;
        } else if(number < mid_sqr){
            printf("(number < mid_sqr)");
            end = mid-1;
        }
    }
    
    // floating value
    int decimal_max_limit = 31; // 52-bits floating point 16
    int decimal_point = 1;
    while(decimal_max_limit--) {
        double base=1;
        double mid_d, mid_sqr_d;
        double start_d, end_d;
        
        printf("\nDecimal point : %d, ans : %.15f", decimal_point, ans);
        int decimal_point_t = decimal_point;
        while(decimal_point_t--) {
            base *= 10;
        }
        decimal_point++;
        
        start = 1;
        end = 9;
        
        double ans_d;
        while(start<=end) {
            double mid_sqr_d;
            
            mid = (start+end)/2;
            
            start_d = ans+(start/base);
            end_d = ans+(end/base);
            mid_d = ans+(mid/base);
            
            mid_sqr_d = mid_d * mid_d;
            printf("\nstart : %.15f, end : %.15f, mid : %.15f, mid*mid = %.15f ", start_d, end_d, mid_d, mid_sqr_d);
            
            if ((double)number > mid_sqr_d) {
                printf("(number > mid_sqr)");
                start = mid+1;
                ans_d = mid_d;
            } else if((double)number == mid_sqr_d){
                printf("(number = mid_sqr)");
                return mid_d;
            } else if((double)number < mid_sqr_d){
                printf("(number < mid_sqr)");
                end = mid-1;
            }
        }
        ans = ans_d;
    }
    
    return ans;
}