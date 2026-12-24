fn main() {
    let x = true;
    if x {
        println!("{}", x);
    }
}

#[test]
fn t() {
    assert_eq!(1 + 1, 2);
}
