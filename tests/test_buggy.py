from sample_code.buggy import check_number

def test_check_number_true():
    assert check_number(10) == True

def test_check_number_false():
    assert check_number(5) == False